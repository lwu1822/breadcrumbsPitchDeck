import fs from "node:fs";
import path from "node:path";

const srcDir = path.resolve(process.cwd(), "..", "introduction-deck");
const outDir = path.resolve(process.cwd(), "dist");

if (!fs.existsSync(srcDir)) {
  throw new Error(`Expected introduction-deck folder at ${srcDir}`);
}

fs.rmSync(outDir, { recursive: true, force: true });
fs.cpSync(srcDir, outDir, {
  recursive: true,
  filter: (p) => path.basename(p) !== "serve.py",
});

console.log(`Deployed introduction-deck -> ${outDir}`);
