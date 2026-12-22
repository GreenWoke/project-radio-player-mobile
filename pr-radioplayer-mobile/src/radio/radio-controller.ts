import type { AudioPlayer, AudioStatus } from "expo-audio";

import { fetchNowPlaying, type Track } from "./now-playing";
import { stations, type Station, type StationId } from "./stations";

export type PlaybackState = "paused" | "loading" | "playing" | "error";

export type RadioState = {
  station: Station;
  playback: PlaybackState;
  /** Null until the first response for this station arrives. */
  track: Track | null;
  volume: number;
};

const NOW_PLAYING_INTERVAL_MS = 15_000;
/** After a pause this long, resuming reloads the stream so you hear what's live. */
const STALE_PAUSE_MS = 3_000;
/** Status updates sent just before a play or pause can arrive just after it. Ignore them. */
const SETTLE_MS = 500;
const STALL_TIMEOUT_MS = 15_000;
const RETRY_DELAYS_MS = [0, 2_000, 5_000, 10_000, 20_000];

/**
 * Owns the one audio player in the app: which station is tuned, whether it should
 * be playing, reconnecting when the stream drops, and what the lock screen shows.
 */
export class RadioController {
  private state: RadioState = {
    station: stations.underground,
    playback: "paused",
    track: null,
    volume: 1,
  };
  private listeners = new Set<() => void>();

  /** What the listener asked for, as opposed to what the player is doing right now. */
  private wantsToPlay = false;
  private hasPlayedSinceTuning = false;
  private pausedAt = 0;
  private lastCommandAt = 0;
  private lastProgressAt = 0;
  private retryCount = 0;
  private retryTimer: ReturnType<typeof setTimeout> | null = null;

  private tracks = new Map<StationId, Track>();
  private lastFetch: { stationId: StationId; at: number } | null = null;

  constructor(private player: AudioPlayer) {}

  /** Starts listening to the player. Returns a cleanup function. */
  connect() {
    const subscription = this.player.addListener("playbackStatusUpdate", this.handleStatus);
    const timer = setInterval(this.tick, 5_000);
    this.tick();
    return () => {
      subscription.remove();
      clearInterval(timer);
      this.cancelRetry();
    };
  }

  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  getState = () => this.state;

  /** Shows a station. If the radio is already on, it retunes, like turning a dial. */
  selectStation = (id: StationId) => {
    if (id === this.state.station.id) return;
    this.setState({ station: stations[id], track: this.tracks.get(id) ?? null });
    if (this.wantsToPlay) {
      this.play();
    } else {
      this.cancelRetry();
      // Drop the old station from the lock screen so its play button can't bring it back.
      this.player.clearLockScreenControls();
      this.player.replace(null);
      this.setState({ playback: "paused" });
    }
    this.refreshNowPlaying();
  };

  /** Connects to the live stream. Also used to reload it. */
  play = () => {
    this.wantsToPlay = true;
    this.retryCount = 0;
    this.tune();
  };

  pause = () => {
    this.wantsToPlay = false;
    this.pausedAt = Date.now();
    this.lastCommandAt = this.pausedAt;
    this.cancelRetry();
    this.player.pause();
    this.setState({ playback: "paused" });
  };

  toggle = () => {
    if (this.wantsToPlay) {
      this.pause();
    } else {
      this.play();
    }
  };

  setVolume = (volume: number) => {
    this.player.volume = volume;
    this.setState({ volume });
  };

  /** Fetches the current track, at most once per interval for each station. */
  refreshNowPlaying = async () => {
    const { station } = this.state;
    const now = Date.now();
    const isFresh =
      this.lastFetch?.stationId === station.id && now - this.lastFetch.at < NOW_PLAYING_INTERVAL_MS;
    if (isFresh) return;
    this.lastFetch = { stationId: station.id, at: now };

    try {
      const track = await fetchNowPlaying(station);
      this.tracks.set(station.id, track);
      if (this.state.station.id !== station.id) return;

      const previous = this.state.track;
      const isSameTrack =
        previous?.title === track.title &&
        previous.artist === track.artist &&
        previous.artUrl === track.artUrl;
      if (isSameTrack) return;

      this.setState({ track });
      this.player.updateLockScreenMetadata(this.lockScreenMetadata());
    } catch {
      // Keep showing the last known track. The next poll tries again.
    }
  };

  private tune() {
    this.cancelRetry();
    this.hasPlayedSinceTuning = false;
    this.lastProgressAt = Date.now();
    this.lastCommandAt = this.lastProgressAt;
    this.setState({ playback: "loading" });

    this.player.replace({ uri: this.state.station.streamUrl });
    this.player.volume = this.state.volume;
    // Android also needs this for playback to continue in the background.
    this.player.setActiveForLockScreen(true, this.lockScreenMetadata(), { isLiveStream: true });
    this.player.play();
  }

  private handleStatus = (status: AudioStatus) => {
    // Android suspends JS timers in the background, but player events keep arriving,
    // so they also drive the now playing updates for the lock screen.
    void this.refreshNowPlaying();

    if (status.error || status.didJustFinish) {
      if (this.wantsToPlay) this.scheduleRetry();
      return;
    }

    if (Date.now() - this.lastCommandAt < SETTLE_MS) return;

    if (status.playing && !status.isBuffering) {
      this.handlePlaying();
      return;
    }

    if (!this.wantsToPlay || this.retryTimer) return;

    const pausedOutsideApp =
      this.hasPlayedSinceTuning && !status.isBuffering && status.timeControlStatus === "paused";
    if (pausedOutsideApp) {
      // Lock screen, headphones, or an incoming call.
      this.wantsToPlay = false;
      this.pausedAt = Date.now();
      this.setState({ playback: "paused" });
    } else {
      this.setState({ playback: "loading" });
    }
  };

  private handlePlaying() {
    const now = Date.now();

    if (!this.wantsToPlay) {
      const pausedFor = now - this.pausedAt;
      // Resumed from outside the app, which plays on from the old buffer.
      this.wantsToPlay = true;
      if (pausedFor > STALE_PAUSE_MS) {
        this.play();
        return;
      }
    }

    this.cancelRetry();
    this.hasPlayedSinceTuning = true;
    this.lastProgressAt = now;
    this.retryCount = 0;
    this.setState({ playback: "playing" });
  }

  private tick = () => {
    void this.refreshNowPlaying();

    const isStalled =
      this.state.playback === "loading" && Date.now() - this.lastProgressAt > STALL_TIMEOUT_MS;
    if (isStalled) this.scheduleRetry();
  };

  private scheduleRetry() {
    if (this.retryTimer) return;

    if (this.retryCount >= RETRY_DELAYS_MS.length) {
      this.wantsToPlay = false;
      this.player.pause();
      this.setState({ playback: "error" });
      return;
    }

    const delay = RETRY_DELAYS_MS[this.retryCount++];
    this.setState({ playback: "loading" });
    if (delay === 0) {
      this.tune();
    } else {
      this.retryTimer = setTimeout(() => this.tune(), delay);
    }
  }

  private cancelRetry() {
    if (this.retryTimer) clearTimeout(this.retryTimer);
    this.retryTimer = null;
  }

  private lockScreenMetadata() {
    const { station, track } = this.state;
    return {
      title: track?.title ?? station.name,
      artist: track?.artist || "Project Radio",
      albumTitle: station.name,
      artworkUrl: track?.artUrl,
    };
  }

  private setState(patch: Partial<RadioState>) {
    const keys = Object.keys(patch) as (keyof RadioState)[];
    if (keys.every((key) => this.state[key] === patch[key])) return;
    this.state = { ...this.state, ...patch };
    this.listeners.forEach((listener) => listener());
  }
}
