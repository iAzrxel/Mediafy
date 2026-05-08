export type DownloadMode =
  | "mp3"
  | "mp4"
  | "playlist-mp3"
  | "playlist-mp4"
  | "formats";

export const VALID_MODES: DownloadMode[] = [
  "mp3",
  "mp4",
  "playlist-mp3",
  "playlist-mp4",
  "formats",
];

export function isValidMode(mode: string): mode is DownloadMode {
  return VALID_MODES.includes(mode.toLowerCase() as DownloadMode);
}
