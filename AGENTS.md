# DJ

Guidance for AI agents working in this repository. It holds judgment only: anything a tool can check lives in a check, not here.

## Intent

Professional DJ software: decks, a mixer, a library and hardware control, good enough to play a real set on. Sound quality and timing come first. A feature that risks an audible glitch is not finished.

The owner is not a software developer. They decide what the product should do and judge results by using it. Explain choices in plain language and show proof they can see or hear.

## Scope

- Current milestone and feature names: `docs/feature-map.md`. Use those names in code, tests and conversation.
- The product is original. Other DJ products are inspiration for what DJs expect, never a source of names, artwork, layouts, file formats or code.
- Flag before building: anything that needs a paid service, anything that handles users' music files outside their own machine, and anything not on the feature map.

## Map

- `crates/engine`: all sound math. It has no access to files, network, clocks or threads, by construction. It must behave identically in the browser, on desktop and in tests.
- `ui`: what the DJ sees and touches. No sound math here; it asks the engine.
- `guardrails`: the checks that protect the rules, and their baselines. Owner-approved changes only.
- `docs/decisions`: why the big choices were made. Read the relevant record before changing direction.

## How to verify

- Run `./check` before proposing any change. CI runs the same script.
- Engine behaviour is proven with property tests (rules that must hold for every input), not only examples.
- Every change request states its change type and attaches the proof that type requires (`.github/pull_request_template.md`).

## When a check fails

Fix the cause. Do not silence the check, skip the test, loosen a baseline or edit expected results to match new output. If you believe the check is wrong, stop and say so.

## When you are corrected

A correction from the owner or a reviewer is a missing check. Record it in `docs/corrections/` and propose the check that would have caught it, placed as high as possible: impossible by design, then failing automatically, then visible when run. Written guidance here is the last resort.

## Judgment calls

- Prefer making a mistake impossible through the shape of the code over detecting it afterwards.
- One way to do each thing. If you need a second pattern, replace the first everywhere or do not add it.
- No comments explaining a workaround. If a workaround seems necessary, the design is wrong somewhere: say where.
- Small changes. One purpose per change request.
