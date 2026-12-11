import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const scanned = ["crates", "ui"];
const skippedDirs = new Set(["node_modules", "target", "dist", ".git"]);
const extensions = [".rs", ".ts", ".tsx", ".js", ".mjs"];

const patterns = {
  "rust-allow": /#!?\[\s*(allow|expect)\s*\(/g,
  "rust-ignored-test": /#\[\s*ignore/g,
  "ts-suppress": /@ts-(ignore|expect-error|nocheck)/g,
  "eslint-disable": /eslint-disable/g,
  "skipped-test": /\b(it|test|describe)\.(skip|only|todo)\b/g,
};

function* files(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!skippedDirs.has(entry.name)) yield* files(join(dir, entry.name));
    } else if (extensions.some((ext) => entry.name.endsWith(ext))) {
      yield join(dir, entry.name);
    }
  }
}

const counts = Object.fromEntries(Object.keys(patterns).map((name) => [name, 0]));
const hits = [];
for (const dir of scanned) {
  for (const file of files(join(root, dir))) {
    const lines = readFileSync(file, "utf8").split("\n");
    lines.forEach((line, index) => {
      for (const [name, pattern] of Object.entries(patterns)) {
        const found = line.match(pattern);
        if (found) {
          counts[name] += found.length;
          hits.push(`  ${name}: ${file.slice(root.length)}:${index + 1}`);
        }
      }
    });
  }
}

const baseline = JSON.parse(readFileSync(new URL("./suppressions-baseline.json", import.meta.url), "utf8"));
const over = Object.keys(patterns).filter((name) => counts[name] > (baseline[name] ?? 0));
const under = Object.keys(patterns).filter((name) => counts[name] < (baseline[name] ?? 0));

if (over.length > 0) {
  console.error(`suppressions: this change switches off a check or a test (${over
    .map((name) => `${name}: ${counts[name]}, allowed ${baseline[name] ?? 0}`)
    .join("; ")}).
${hits.join("\n")}
Why: silencing a check hides the problem instead of fixing it, and the next change copies the habit.
Fix: remove the suppression and fix what the check or test is complaining about.
     If the check itself is wrong, fix the check. Only the owner may raise guardrails/suppressions-baseline.json.`);
  process.exit(1);
}
if (under.length > 0) {
  console.log(`suppressions: count went down for ${under.join(", ")}. Lower guardrails/suppressions-baseline.json to lock that in.`);
}
console.log("suppressions: ok");
