// GitHub Pages serves 404.html for unknown paths. Every real route also gets its
// own directory with an index.html, so the path answers 200 and the app boots
// straight into the page.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { products } from "../src/content/products.js";

const dist = join(process.cwd(), "docs");
const from = join(dist, "index.html");
if (!existsSync(from)) {
  console.error("copy-404: docs/index.html not found, run the build first");
  process.exit(1);
}

const routes = ["shop", "look", "lookbook", "story", "visit"];
const detailRoutes = products.map((p) => `shop/${p.id}`);

for (const route of [...routes, ...detailRoutes]) {
  mkdirSync(join(dist, route), { recursive: true });
  copyFileSync(from, join(dist, route, "index.html"));
}

copyFileSync(from, join(dist, "404.html"));
console.log(`copy-404: wrote 404.html plus ${routes.length + detailRoutes.length} route entries`);
