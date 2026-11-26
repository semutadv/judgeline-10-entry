// Make the Judge Laugh in One Line — make.fun one-line contest entry.
// The program writes the joke to entry.txt in the output directory.
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, aimed at the bench, no footnotes:
// the laugh is scheduled for the very end, as the rules require.
const LINE =
  "Adulthood is just walking from room to room looking for the thing you were holding thirty seconds ago, forever, until further notice.";

function targetDir(): string {
  const env = process.env.OUTPUT_DIR;
  return env && env.trim().length > 0 ? env : "/output";
}

function emptyDir(dir: string): void {
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    return;
  }
  // Contents only: the output directory itself is a mount point.
  for (const child of readdirSync(dir)) {
    rmSync(join(dir, child), { recursive: true, force: true });
  }
}

const dir = targetDir();
emptyDir(dir);
writeFileSync(join(dir, "entry.txt"), LINE + "\n", "utf8");
console.log("line written:", LINE.length, "characters");
