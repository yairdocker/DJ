import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const allowed = new Set(
  readFileSync(new URL("./engine-deps.allow", import.meta.url), "utf8")
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#")),
);

const metadata = JSON.parse(
  execFileSync("cargo", ["metadata", "--no-deps", "--format-version", "1"], {
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  }),
);
const engine = metadata.packages.find((pkg) => pkg.name === "engine");
if (!engine) {
  console.error("engine-deps: could not find the `engine` crate in the workspace.");
  process.exit(1);
}

const unexpected = engine.dependencies
  .filter((dep) => dep.kind === null && !allowed.has(dep.name))
  .map((dep) => dep.name);

if (unexpected.length > 0) {
  console.error(`engine-deps: the engine depends on a crate that is not approved: ${unexpected.join(", ")}.
Why: the engine must stay pure sound math so it runs identically in the browser, on desktop and in tests.
     A new dependency can bring in files, network, clocks or threads.
Fix: put code that touches the outside world in a shell around the engine, not in crates/engine.
     If the engine truly needs this crate, ask the owner to add it to guardrails/engine-deps.allow.`);
  process.exit(1);
}
console.log(`engine-deps: ok (${[...allowed].join(", ")})`);
