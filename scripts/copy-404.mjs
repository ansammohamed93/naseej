import { copyFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const dist = join(process.cwd(), "docs");
const from = join(dist, "index.html");
const to = join(dist, "404.html");

if (!existsSync(from)) {
  console.error("copy-404: docs/index.html not found, run the build first");
  process.exit(1);
}
copyFileSync(from, to);
console.log("copy-404: wrote docs/404.html for direct hits on client routes");
