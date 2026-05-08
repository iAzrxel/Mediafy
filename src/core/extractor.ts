import { execa } from "execa";

export async function listFormats(url: string) {
  console.log("[Mediafy] Listando formatos disponiveis...");

  await execa("yt-dlp", ["-F", url], {
    stdio: "inherit",
  });
}
