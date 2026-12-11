# Corrections

Every time an agent's work has to be corrected, the lesson becomes a permanent check instead of a reminder.

## The loop

1. **Record it.** Copy `TEMPLATE.md` to `NNNN-short-name.md` in this folder (next free number).
2. **Name the root cause,** not the symptom.
3. **Pick the strongest fix that fits:**
   1. Make it impossible: change the design so the mistake cannot be written.
   2. Make it fail automatically: a lint rule, a type, a test or a guardrail script in `./check`.
   3. Make it visible: a test that runs the real thing and shows the result.
   4. Written guidance in `AGENTS.md`: only for judgment no tool can check.
4. **Ship the check with a message that teaches:** what is wrong, why it matters, how to fix the cause.
5. **If old code already breaks the new rule,** record today's count as a baseline that may only go down, then clean up gradually.
6. **Delete any written rule the check replaces.**

A second occurrence of the same mistake always goes through this loop.
