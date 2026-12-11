import { readFileSync } from "node:fs";

const root = new URL("..", import.meta.url);
const maxLines = 150;
const problems = [];

const claude = readFileSync(new URL("CLAUDE.md", root), "utf8").trim();
if (claude !== "@AGENTS.md") {
  problems.push(`CLAUDE.md must contain only "@AGENTS.md".
Why: two hand-edited rules files drift apart, and agents then follow different rules.
Fix: put the guidance in AGENTS.md; leave CLAUDE.md as the one-line pointer.`);
}

const lines = readFileSync(new URL("AGENTS.md", root), "utf8").split("\n").length;
if (lines > maxLines) {
  problems.push(`AGENTS.md is ${lines} lines; the limit is ${maxLines}.
Why: long rules files get skimmed, and written rules cannot be enforced.
Fix: turn anything a tool could check into a check (see docs/corrections/README.md) and delete the prose.`);
}

if (problems.length > 0) {
  console.error(problems.map((problem) => `rules-files: ${problem}`).join("\n\n"));
  process.exit(1);
}
console.log("rules-files: ok");
