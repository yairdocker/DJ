import { readFileSync } from "node:fs";

const input = JSON.parse(readFileSync(0, "utf8"));
const command = input.tool_input?.command ?? "";

const rules = [
  {
    pattern: /\bgit\b[^|;&]*\bpush\b[^|;&]*(--force(?!-with-lease)|\s-f(\s|$))/,
    message: `Blocked: force-pushing can destroy other people's work.
Fix: push normally. If the push is rejected, fetch and merge the remote branch first.`,
  },
  {
    pattern: /\bgit\b[^|;&]*\bpush\b[^|;&]*(\s|:)(main|master)(\s|$)/,
    message: `Blocked: changes never go straight to the main branch.
Fix: push your own branch and open a change request, so the checks run first.`,
  },
  {
    pattern: /\bgit\b[^|;&]*--no-verify/,
    message: `Blocked: --no-verify skips the project's checks.
Fix: run the command without it and fix whatever the checks report.`,
  },
];

const broken = rules.find((rule) => rule.pattern.test(command));
if (broken) {
  console.error(broken.message);
  process.exit(2);
}
