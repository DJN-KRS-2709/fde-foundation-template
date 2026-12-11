# Kestrel Mutual: Storm Ilse emergency advances

This is the case you work on in every lab. Read it once before Module 1.

**Kestrel Mutual** insures 1.4 million homes in the Netherlands and Flanders. Its claims hub in Utrecht has 140 claims handlers.

On the night of 27 October, Storm Ilse crossed the coast. In ten days Kestrel received **38,400 storm claims**. A normal ten days brings about 3,100.

Families who cannot stay in their homes are promised an **emergency advance of €1,500 within 24 hours**. Today the median wait for that advance is **11 days**.

Last spring a vendor ran a pilot called **ClaimPilot**. It never reached production. The board now wants a forward deployed pod inside the Utrecht hub for ten weeks, with one question on the table:

> Can we pay the right families their emergency advance within 24 hours, without paying the wrong ones?

You are that pod. Across four labs you build **ClaimPilot Triage**, a working web app that triages emergency advance claims, and you prove it is safe enough to switch on.

## What is in this folder

| Path | What it is | Lab |
|---|---|---|
| `pilot/` | The vendor's pilot report, adjuster interviews, weekly usage, steering minutes | Lab 1 |
| `discovery/` | The board's four ideas, shadowing notes, hub telemetry | Lab 1 |
| `rules/sop-emergency-advance.md` | The emergency advance SOP, rule by rule | Labs 1 to 4 |
| `rules/compliance-rules.md` | What Compliance says must never happen (critical errors C1 to C5) | Labs 1 to 4 |
| `rules/go-live-rule.md` | The go-live and rollback rule agreed with the Head of Claims | Lab 4 |

The claims themselves are in `data/`, and the golden set is in `evals/`.
