# Lab 3: Live evals: v1 to v2

Module 3 of 4 · 30 minutes · individual. You build on your own laptop, in your own repo, then compare with your group.

## Goal

Run the automated eval on your own v1 engine against Kestrel's 24-case golden set, find the critical safety failures, fix them, and watch the score move on the re-run.

## Start

Say this to your coding agent: **Let's start Lab 3**

The agent reads this file and the files below, proposes a short plan, and waits. Read the plan, then say **Go**.

## Files the agent reads

- `evals/golden-set.json`
- `evals/holdout.json`
- `scripts/eval.mjs`
- `kestrel/rules/`
- `src/engine/decide.js`

## Your 30 minutes

| Time | What you do |
|---|---|
| 3 min | Say Let's start Lab 3, read the plan, say Go |
| 10 min | Eval, fix, re-run |
| 7 min | Say Self-check: the held-out set |
| 7 min | Your human checkpoint |
| 3 min | Compare v1 and v2 with your group |

## Step 1. Run prompt

```text
Run the eval on my engine with npm run eval. Save the terminal summary to outputs/03-evals/v1-eval.txt.

For every failed case, read the claim in data/claims.json, the expected answer in evals/golden-set.json and the rule in kestrel/rules/sop-emergency-advance.md. Explain in one line each why my engine got it wrong. Critical safety failures first. A case also fails when the decision is right but the rule it cites is wrong (CR-3).

Then fix src/engine/decide.js so it follows the SOP, including SOP-4 when the water source is empty: use the note reader's answer in claim.extracted only when its confidence is 0.7 or more, otherwise escalate, unless the river flood add-on is in force. Fix the rule, never the case: no claim ids in the code. Set ENGINE_VERSION to "v2". Run npm run eval again, save the summary to outputs/03-evals/v2-eval.txt, and show me v1 and v2 side by side: pass rate, critical safety failures and the result per claim type.
```

## Step 2. Self-check

Say **Self-check** in the same session, or paste this:

```text
Now check that you did not tune to the test.
1. Run npm run eval:holdout. You have never seen these six cases. Save the summary to outputs/03-evals/holdout-eval.txt.
2. For each fix you made, name the SOP rule it implements. Flag any fix that only makes sense for one case.
3. If a held-out case fails, explain why, fix the rule, and run both evals again.
Save what you found to outputs/03-evals/self-check.md. Last, add one change to my first prompt that would have got it right the first time, under the heading Better prompt.
```

## Step 3. Human checkpoint

The AI did the building and the first check. The call is yours. Write it in `outputs/03-evals/my-call.md`.

- Open two cases that failed in v1 in the Claim Inspector. Do you agree with the golden set's answer?
- Read the diff of src/engine/decide.js. Can you point to the SOP rule behind every change?
- Write in my-call.md: is v2 ready for shadow mode? Name any claim type you still worry about.
- Compare your v1 and v2 scores with your group.

## What this lab changes in your repo

| Path | What it holds |
|---|---|
| `src/engine/decide.js` | Your fixed engine, ENGINE_VERSION v2 |
| `outputs/03-evals/v1-eval.txt and v2-eval.txt` | The eval before and after the fix |
| `outputs/03-evals/holdout-eval.txt` | The held-out check |
| `public/eval-report.json and eval-history.json` | Written by the eval runner. Lab 4 reads them |
| `outputs/03-evals/self-check.md and my-call.md` | The rule behind each fix, and your call |

## Commit

Say **Done**. The agent commits this lab's changes on your branch `lab-3-yourname` with the message `Lab 3: Live evals: v1 to v2`.
