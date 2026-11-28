// DealTruth Friday — hand-in program.
//
// When the grader runs this file it assembles the entry in the output
// directory: it copies the static site (app/) and the screenshots
// (screenshots/) out of this repository, then asks the kit's dossier
// builder to describe them in dossier.json. Nothing here fetches the
// network, nothing here rewrites a price, and the same repository
// always produces the same output bytes.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function countFiles(dir) {
  let n = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    n += entry.isDirectory() ? countFiles(p) : 1;
  }
  return n;
}

function main() {
  const appDir = join(repoRoot, "app");
  const shotsDir = join(repoRoot, "screenshots");
  if (!existsSync(appDir)) throw new Error("app/ is missing from the repository");
  if (!existsSync(shotsDir)) throw new Error("screenshots/ is missing from the repository");
  if (!existsSync(join(appDir, "index.html"))) throw new Error("app/index.html is missing");

  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });
  cpSync(appDir, join(outDir, "app"), { recursive: true });
  cpSync(shotsDir, join(outDir, "screenshots"), { recursive: true });

  const dossier = buildDossier(repoRoot, {
    text_max_bytes: 400000,
    screenshots: { max: 4, max_bytes: 1048576 },
    app_max_files: 993,
    app_max_bytes: 16777216,
    app_path_max_bytes: 1000,
  });
  writeFileSync(join(outDir, "dossier.json"), dossier);

  const appFiles = countFiles(appDir);
  const shotFiles = readdirSync(shotsDir).filter((f) => statSync(join(shotsDir, f)).isFile()).length;
  console.log("DealTruth Friday hand-in complete.");
  console.log("app files: " + appFiles + ", screenshots: " + shotFiles + ", dossier bytes: " + dossier.length);
}

main();
