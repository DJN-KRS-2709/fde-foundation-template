# Kestrel Mutual: Storm Ilse emergency advances

This is the case you work on in every lab. Read it once before Module 1.

**Kestrel Mutual** insures 1.4 million homes in the Netherlands and Flanders. Its claims hub in Utrecht has 140 claims handlers.

In week 44, Storm Ilse crossed the coast at night. In ten days Kestrel received **38,400 storm claims**. A normal ten days brings about 3,100.

Some families cannot stay in their homes. Kestrel promises them an **emergency advance** within 24 hours: €1,500 for one person, €3,000 for two adults, €5,000 for a household with children or a vulnerable member. Today the median wait for that advance is **11 days**.

Last spring a vendor ran a pilot called **ClaimPilot**. It never reached production. The board now wants a forward deployed pod inside the Utrecht hub for ten weeks, with one question on the table:

> Can we pay the right families their emergency advance within 24 hours, without paying the wrong ones?

## How to use this kit

This kit lives in the `lab-kit/` folder of your starter repo. Every file is already in the repo, so there is nothing to copy into a chat.

1. Open the repo in Cursor, Claude Code or Codex.
2. Say **Let's start Lab 1** (or 2, 3, 4). The agent reads `labs/lab-N-*.md` and the files listed there, proposes a short plan, and waits for you to say **Go**.
3. The agent runs the prompt, then the self-check in the same session, and saves its work in that lab's folder in `outputs/` (for example `outputs/01-pilot-autopsy/`).
4. You do the human checkpoint, then the agent commits everything on your lab branch.

The four labs build one capstone. Lab 4 pulls your outputs from Labs 1 to 3 into `outputs/04-readout/readout.html`, the Kestrel Mutual readout you present live to be certified.

| Folder | Lab | What is inside |
|---|---|---|
| `lab-1-pilot-autopsy/` | Lab 1 | The vendor's pilot report, adjuster interviews, weekly usage, steering minutes |
| `lab-2-pick-the-problem/` | Lab 2 | Four candidate use cases, three weeks of hub telemetry, shadowing notes |
| `lab-3-evals/` | Lab 3 | The emergency advance SOP, the legacy ClaimsCore API spec, compliance constraints, a 24-case golden set, the agent's first run |
| `lab-4-shadow-readout/` | Lab 4 | Two weeks of shadow mode on live claims, cost and latency, a readout template |
