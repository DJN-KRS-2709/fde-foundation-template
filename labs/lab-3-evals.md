# Lab 3: Score the first run

Module 3 of 4 · 30 minutes · individual. You run this lab on your own laptop, then compare with your group.

## Goal

Write the acceptance criteria for emergency advance triage, then score the agent's first run against the 24-case golden set and decide if it is ready for shadow mode.

## Start

Say this to your coding agent: **Let's start Lab 3**

The agent reads this file and the files below, proposes a short plan, and waits. Read the plan, then say **Go**.

## Files the agent reads

- `lab-kit/00-START-HERE.md`
- `lab-kit/lab-3-evals/emergency-advance-sop.md`
- `lab-kit/lab-3-evals/claimscore-api-spec.yaml`
- `lab-kit/lab-3-evals/compliance-constraints.md`
- `lab-kit/lab-3-evals/golden-set-v1.csv`
- `lab-kit/lab-3-evals/agent-run-1.csv`

## Your earlier work the agent also reads

Labs are cumulative. If one of these is missing, the agent stops and tells you which lab to finish first.

- `outputs/02-pick-the-problem/self-checked.md`
- `outputs/02-pick-the-problem/my-call.md`

## Your 30 minutes

| Time | What you do |
|---|---|
| 5 min | Say Let's start Lab 3, read the plan, say Go |
| 10 min | Read, then run the self-check |
| 10 min | Your human checkpoint |
| 5 min | Compare with your group |

## Step 1. Run prompt

The agent runs this when you say Go. You can also paste it yourself.

```text
You are the forward deployed engineer building the emergency advance triage agent for Kestrel Mutual. Read lab-kit/00-START-HERE.md and the five files in lab-kit/lab-3-evals/: the SOP, the legacy API spec, the compliance constraints, the golden set and the agent's first run. Also read my Lab 2 work: outputs/02-pick-the-problem/self-checked.md and my-call.md, for the idea I picked and its trigger, inputs and done. The kit is built for idea B. If I picked a different idea, say so in one line and continue with B. If those files are missing, stop and tell me.

Part A. Acceptance criteria. Write:
1. An accuracy target for standard cases and one for critical cases. Use the risk_tier column to tell them apart.
2. The critical errors, using the codes C1, C2 and C3 from the compliance file.
3. Which API endpoints the agent may call, and which actions only a person may take.

Part B. Score the first run. Compare agent-run-1 with golden-set-v1, case by case.
1. A table with: case_id, expected decision and amount, agent decision and amount, match yes or no, and for every miss the SOP rule or compliance code involved.
2. Accuracy overall, and for standard and critical cases separately, as "x of y".
3. Every critical error, with its code.
4. One line: ready for shadow mode, or not ready, and why.

A case matches only if both the decision and the amount match. Use only those files.

Save Part A and Part B to outputs/03-evals/first-pass.md.
```

## Step 2. Self-check, same session

When the first answer is saved, say **Self-check**, or paste this. Stay in the same session.

```text
Now check your own answer before I review it.
1. Recount the matches row by row from the two CSV files. List the case_ids that do not match.
2. For every critical error you named, quote the compliance rule it breaks. Remove any you cannot back up.
3. For every miss, say whether the fix belongs in the agent's instructions, in its tools, or in the golden set. Use only rules that are already in the SOP.
Save the corrected answer to outputs/03-evals/self-checked.md in the same format, followed by two lines on what you changed and why. Leave first-pass.md as it is.
Last, add one change to my first prompt that would have got the corrected answer the first time, under the heading Better prompt.
```

## Step 3. Human checkpoint

The AI did the reading and the first pass. The call is yours. Write it in `outputs/03-evals/my-call.md`.

- [ ] Open golden-set-v1.csv and agent-run-1.csv. Find the critical errors yourself and compare.
- [ ] Check the total: count the matching rows yourself.
- [ ] Decide: would you let this agent into shadow mode? Write your answer in one line, with your reason.
- [ ] Compare with your group: same total, same critical errors?

## Outputs

| Path | What it holds |
|---|---|
| `outputs/03-evals/first-pass.md` | The agent's first answer, saved before any checking |
| `outputs/03-evals/self-checked.md` | The corrected answer, what changed, and a better prompt |
| `outputs/03-evals/my-call.md` | Your human checkpoint: what you verified and the call you made |

## Commit

Work on a branch named `lab-3-yourname` (your first name in place of yourname). When your call is written:

```bash
git add outputs/03-evals
git commit -m "Lab 3: Score the first run"
```

Compare first-pass.md with self-checked.md in the debrief. What changed, and would you have caught it yourself?
