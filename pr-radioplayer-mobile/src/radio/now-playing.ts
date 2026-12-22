import type { Station } from "./stations";

export type Track = {
  title: string;
  artist: string;
  artUrl?: string;
};

type NowPlayingResponse = {
  now_playing?: { song?: { title?: string; artist?: string; art?: string } };
};

export async function fetchNowPlaying(station: Station): Promise<Track> {
  const response = await fetch(station.nowPlayingUrl, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Now playing request failed: ${response.status}`);
  }

  const data = (await response.json()) as NowPlayingResponse;
  const song = data.now_playing?.song;
  return {
    title: song?.title || "Unknown track",
    artist: song?.artist || "",
    artUrl: song?.art || undefined,
  };
}
