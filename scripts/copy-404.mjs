// Pages serves 404.html for any path it does not have a folder for, so every
// real route gets a folder with its own index.html and answers 200.
import { copyFileSync, mkdirSync } from "node:fs";

const routes = ["shop", "lookbook", "atelier", "visit", "sizes"];
const pieceIds = ["piece-1", "piece-2", "piece-3", "piece-4", "piece-5", "piece-6", "piece-7", "piece-8"];

for (const route of [...routes, ...pieceIds.map((id) => `shop/${id}`)]) {
  mkdirSync(`docs/${route}`, { recursive: true });
  copyFileSync("docs/index.html", `docs/${route}/index.html`);
}
copyFileSync("docs/index.html", "docs/404.html");
console.log(`docs/404.html plus ${routes.length + pieceIds.length} route entries`);
