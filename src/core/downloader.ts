import { execa } from "execa";
import { DownloadMode } from "./formats";
import { listFormats } from "./extractor";
import { ensureDownloadFolders } from "../utils/filesystem";

export async function downloadMedia(mode: DownloadMode, url: string) {
  if (mode === "mp3") {
    return downloadMp3(url);
  }

  if (mode == "formats") {
    await listFormats(url);
  }

  return downloadVideo(url);
}

export async function downloadMp3(url: string) {
  await ensureDownloadFolders();
  console.log("[Mediafy] Baixando MP3...");

  await execa(
    "yt-dlp",
    [
      "--no-playlist",
      "-x",
      "--audio-format",
      "mp3",
      "-o",
      "downloads/audio/%(title)s.%(ext)s",
      url,
    ],
    {
      stdio: "inherit",
    },
  );

  console.log("[Mediafy] Download concluído!");
}

export async function downloadVideo(url: string) {
  await ensureDownloadFolders();
  console.log("[Mediafy] Baixando vídeo...");

  await execa(
    "yt-dlp",
    [
      "--no-playlist",
      "-f",
      "bestvideo+bestaudio/best",
      "--merge-output-format",
      "mp4",
      "-o",
      "downloads/video/%(title)s.%(ext)s",
      url,
    ],
    {
      stdio: "inherit",
    },
  );

  console.log("[Mediafy] Download concluído!");
}

export async function downloadPlaylistMp3(url: string) {
  console.log("[Mediafy] Baixando playlist em MP3...");

  await execa(
    "yt-dlp",
    [
      "-x",
      "--audio-format",
      "mp3",
      "-o",
      "downloads/audio/%(playlist_title)s/%(playlist_index)s - %(title)s.%(ext)s",
      url,
    ],
    { stdio: "inherit" },
  );

  console.log("[Mediafy] Playlist concluída!");
}

export async function downloadPlaylistVideo(url: string) {
  console.log("[Mediafy] Baixando playlist em vídeo...");

  await execa(
    "yt-dlp",
    [
      "-f",
      "bestvideo+bestaudio/best",
      "--merge-output-format",
      "mp4",
      "-o",
      "downloads/video/%(playlist_title)s/%(playlist_index)s - %(title)s.%(ext)s",
      url,
    ],
    { stdio: "inherit" },
  );

  console.log("[Mediafy] Playlist concluída!");
}
