import { downloadMedia } from "../core/downloader";
import { isValidMode } from "../core/formats";
import { checkFfmpeg } from "../utils/ffmpeg";

export async function runCli() {
  const mode = process.argv[2];
  const url = process.argv[3];

  if (!mode || !url) {
    console.log("Use:");
    console.log("npm run dev -- mp3 <url>");
    console.log("npm run dev -- mp4 <url>");
    console.log("npm run dev -- playlist-mp3 <url>");
    console.log("npm run dev -- playlist-mp4 <url>");
    console.log("npm run dev -- formats <url>");
    return;
  }

  if (!isValidMode(mode)) {
    console.log("[Mediafy] Modo inválido. Use: mp3 ou mp4");
    return;
  }

  const hasFfmpeg = await checkFfmpeg();

  if (!hasFfmpeg) {
    console.log("[Mediafy] ffmpeg não encontrado no PATH.");
    return;
  }

  await downloadMedia(mode, url);
}
