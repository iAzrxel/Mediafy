import fs from "fs/promises";

export async function ensureDownloadFolders() {
  await fs.mkdir("downloads/audio", {
    recursive: true,
  });

  await fs.mkdir("downloads/video", {
    recursive: true,
  });
}
