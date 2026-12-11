# How to run the factory

A guide for the owner. No software background needed.

## The idea in one paragraph

AI helpers write the software. You don't read their code. Instead, the project has guardrails: automatic checks that every change must pass before it can join the product. When a helper gets something wrong, the mistake is turned into a new guardrail, so it can't happen again. Over time there is less for you to watch.

## How to ask for work

1. Open a Claude Code session on this repository.
2. Say what you want **the DJ to be able to do**, in your own words. For example: "Add a play and pause button to Deck A."
3. Use the names in the [feature map](feature-map.md) when you can ("Deck A", "Crossfader"). That keeps everyone talking about the same thing.
4. Keep requests small. One thing at a time gets better results than a list.

The helper will write the change, run the checks, and open a **change request** (GitHub calls it a pull request) for you.

## What to look at when a helper finishes

Each change request says what type of change it is and attaches proof. You look at the proof, not the code.

| Type | What the proof is | Your question |
| --- | --- | --- |
| Sound | The rules the sound must obey, and test results | Are these the right rules? |
| Screen | Before and after pictures | Does it look right? |
| Flow | A short recording of it working | Does it behave the way I asked? |
| Tidy-up | Passing checks | Nothing to look at |
| Rules | The change itself | Did I ask for this rule change? |
| Words | The document | Is it accurate? |

At the bottom of the change request, GitHub shows a green tick or a red cross next to **checks**. Green means every guardrail passed. Never merge on red.

If the proof looks right and the tick is green, press **Merge**. That's your approval.

## When something is wrong

Tell the helper exactly what you saw, in plain words: "the crossfader is backwards" or "the music stutters when I press play twice".

Then ask: **"Add a check so this can't happen again."** That request is the most valuable thing you do. Every correction goes into the [correction log](corrections/README.md) and becomes a permanent guardrail.

If you find yourself giving the same correction twice, the factory has failed, not you. Say so, and the helper must find out why the first guardrail didn't hold.

## What the checks mean

When a check fails, its message says what is wrong, why it matters and how to fix it. You can paste the message to a helper and ask it to fix the cause.

| Check | What it protects |
| --- | --- |
| Rules files | The helpers' written rules stay short and in one place |
| Suppressions | Nobody quietly switches off a check or a test |
| Engine dependencies | The sound engine stays pure: no files, network, clocks or threads |
| Engine: format, lint, tests | The sound math is tidy, can't crash, and obeys its rules |
| UI: types, lint, tests | The screen code is consistent and its tests pass |
| UI: build | The app can actually be assembled |

## What helpers can't do on their own

Some files define the rules themselves. They are listed in `.github/CODEOWNERS`. A helper that tries to edit one is stopped and has to ask you first. Say yes only if you asked for a rule change.

Helpers are also blocked from pushing changes straight into the product without a change request, and from skipping the checks.

## Where things stand

- **Trust level: watched closely.** You merge every change yourself. Automatic merging comes later, one type of change at a time, once there is a track record.
- **Built so far:** the guardrails, the first piece of sound math (the crossfader curve) and an empty app screen.
- **Next:** [Milestone 1](feature-map.md), two decks and a mixer you can hear in a browser.

## One-time setup on GitHub

These need your account, so a helper can't do them. They turn the checks from advice into rules.

1. Open the repository on GitHub, then **Settings → Rules → Rulesets → New ruleset → New branch ruleset**.
2. Name it `main`. Set **Enforcement status** to **Active**.
3. Under **Target branches**, choose **Add target → Include default branch**.
4. Tick these rules:
   - **Restrict deletions**
   - **Block force pushes**
   - **Require a pull request before merging** (leave required approvals at 0: you're the only person, and pressing Merge is your approval)
   - **Require status checks to pass**, then **Add checks** and choose `checks`. It only appears in the list after the pipeline has run once.
5. Press **Create**.
6. Under **Settings → General → Pull Requests**, tick **Automatically delete head branches**.
