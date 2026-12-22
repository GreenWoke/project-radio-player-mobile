export type StationId = "underground" | "project-fm" | "rugged-raw" | "dogstar";

export type Station = {
  id: StationId;
  name: string;
  /** Short label for the station bar. */
  shortName: string;
  streamUrl: string;
  nowPlayingUrl: string;
};

const HOST = "https://signal.projectradio.org";

/** `shortcode` is the station's name on the streaming server. */
function defineStation(id: StationId, name: string, shortName: string, shortcode: string): Station {
  return {
    id,
    name,
    shortName,
    streamUrl: `${HOST}/listen/${shortcode}/radio.mp3`,
    nowPlayingUrl: `${HOST}/api/nowplaying_static/${shortcode}.json`,
  };
}

export const stations: Record<StationId, Station> = {
  underground: defineStation("underground", "Underground.FM", "Underground", "undergroundfm"),
  "project-fm": defineStation("project-fm", "Project FM", "Project FM", "prfm"),
  "rugged-raw": defineStation("rugged-raw", "RuggedRaw.94", "RuggedRaw", "ruggedraw94"),
  dogstar: defineStation("dogstar", "DogStar", "DogStar", "dogstarfm"),
};
