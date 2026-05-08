import { runCli } from "./cli/commands";

runCli().catch((error) => {
  console.error("[Mediafy] Erro:", error.message);
});
