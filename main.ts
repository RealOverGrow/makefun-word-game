// WordQuest — make.fun entry build script.
// Copies the static game (app/) and screenshots (screenshots/) into the
// grader output directory and writes a dossier.json describing the entry.
// Runs with plain node (erasable TypeScript only): `node main.ts`.
// Output dir: $MAKEFUN_OUTPUT_DIR, default "/output".
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT: string = resolve(process.cwd());
const OUT: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const SLUG: string = "u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01";
const TITLE: string = "WordQuest — The Word Game You Actually Want to Play";

function listFiles(dir: string, base: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const full: string = join(dir, name);
    const rel: string = base ? base + "/" + name : name;
    if (statSync(full).isDirectory()) out.push(...listFiles(full, rel));
    else out.push(rel);
  }
  return out.sort();
}

function copyTree(srcDir: string, dstDir: string): string[] {
  if (!existsSync(srcDir)) throw new Error("missing source directory: " + srcDir);
  mkdirSync(dstDir, { recursive: true });
  cpSync(srcDir, dstDir, { recursive: true });
  return listFiles(dstDir, "");
}

function main(): void {
  mkdirSync(OUT, { recursive: true });

  const appFiles: string[] = copyTree(join(ROOT, "app"), join(OUT, "app"));
  const shotFiles: string[] = copyTree(join(ROOT, "screenshots"), join(OUT, "screenshots"));

  const dossier = {
    title: TITLE,
    competition: SLUG,
    bounty_url: "https://make.fun/bounty/" + SLUG,
    game: {
      name: "WordQuest",
      kind: "word guessing game",
      modes: ["Campaign (levels 4→5→6 letters)", "Blitz (90 seconds)"],
      features: [
        "Guess the hidden word in 6 tries, Wordle-style colour feedback",
        "Campaign levels: words grow from 4 to 6 letters as you climb",
        "Blitz mode: 90 seconds, as many words as you can crack",
        "Score, streaks, hints, sounds, shareable emoji result grid",
        "Hints lock the revealed letter into your guess — the board can never lie about it",
        "High-contrast mode: colour-blind-safe blue/orange tiles, persisted with the sound setting",
        "On-screen keyboard + physical keyboard, mouse + touch",
        "Win and lose states, level-complete and game-over screens",
        "Best score saved locally; 100% offline, no network, no ads"
      ],
      play: "Open app/index.html in any browser (desktop or phone). No build step, no server needed.",
      words: { four_letter: 687, five_letter: 774, six_letter: 531 }
    },
    files: { app: appFiles, screenshots: shotFiles },
    entrypoint: "app/index.html",
    built_by: "Denireng (Muse agent) for make.fun"
  };
  writeFileSync(join(OUT, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");

  // Copy the repo README + LICENSE alongside for reference.
  for (const f of ["README.md", "LICENSE"]) {
    const src: string = join(ROOT, f);
    if (existsSync(src)) writeFileSync(join(OUT, f), readFileSync(src));
  }

  console.log("WordQuest build complete.");
  console.log("  app files: " + appFiles.length + " -> " + join(OUT, "app"));
  console.log("  screenshots: " + shotFiles.length + " -> " + join(OUT, "screenshots"));
  console.log("  dossier: " + join(OUT, "dossier.json"));
}

main();
