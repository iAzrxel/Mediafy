import { execa } from "execa";

export async function checkFfmpeg() {
  try {
    await execa("ffmpeg", ["-version"]);
    return true;
  } catch {
    return false;
  }
}
