# 0001: One sound engine, several shells; browser first

Date: 2026-12-11

## Decision

- All sound math lives in one engine written in Rust (`crates/engine`), which cannot reach files, network, clocks or threads.
- The first shell around it is a web app (`ui`, TypeScript and React). The engine will run inside the browser as WebAssembly.
- A desktop shell comes later, when lowest sound delay and deep hardware support are needed. It reuses the same engine unchanged.

## Why

- **Proof.** A pure engine gives the same output for the same input every time, so agents can prove behaviour with tests instead of listening. That is what lets changes be trusted without line-by-line review.
- **Seeing progress.** A web app can be opened from a link on any computer. The owner can try every change without installing anything.
- **No dead end.** DJ software needs very low delay between touching a control and hearing the result, and separate outputs for speakers and headphones. Browsers can do a usable version of both; desktop does them best. Keeping the engine separate means moving to desktop later is adding a shell, not a rewrite.

## Costs accepted

- Sound delay in a browser is higher than in a desktop app.
- Some professional features (timecode vinyl control, some audio hardware) need the desktop shell.
