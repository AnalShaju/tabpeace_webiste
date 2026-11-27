// Runs before `npm run build` (the "prebuild" script). Stops the build while the
// Privacy Policy still has unfilled {{...}} blanks, so they never go live.
import { readFileSync } from "node:fs";

const file = new URL("../src/content/privacy.ts", import.meta.url);
const lines = readFileSync(file, "utf8").split("\n");

// placeholder -> line numbers where it appears
const found = new Map();
lines.forEach((line, i) => {
  for (const [token] of line.matchAll(/\{\{.*?\}\}/g)) {
    found.set(token, [...(found.get(token) ?? []), i + 1]);
  }
});

if (found.size > 0) {
  console.error(
    `\nBuild stopped: the Privacy Policy still has ${found.size} unfilled placeholder(s) in src/content/privacy.ts:\n`,
  );
  for (const [token, at] of found) {
    console.error(`  ${token}  (line ${at.join(", ")})`);
  }
  console.error("\nReplace each one with the real text, then build again.\n");
  process.exit(1);
}

console.log("Privacy Policy check: no placeholders left.");
