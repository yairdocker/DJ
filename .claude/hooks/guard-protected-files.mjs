import { readFileSync } from "node:fs";
import { relative, resolve } from "node:path";

const root = resolve(new URL("../..", import.meta.url).pathname);
const input = JSON.parse(readFileSync(0, "utf8"));
const target = input.tool_input?.file_path ?? input.tool_input?.notebook_path;
if (!target) process.exit(0);

const path = `/${relative(root, resolve(target))}`;
const protectedPaths = readFileSync(resolve(root, ".github/CODEOWNERS"), "utf8")
  .split("\n")
  .map((line) => line.trim().split(/\s+/)[0])
  .filter((entry) => entry?.startsWith("/"));

const match = protectedPaths.find((entry) => (entry.endsWith("/") ? path.startsWith(entry) : path === entry));
if (match) {
  console.log(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: "ask",
        permissionDecisionReason: `${path} is owner-protected (${match} in .github/CODEOWNERS): it defines or protects the project's rules. Only change it if the owner asked for this change.`,
      },
    }),
  );
}
