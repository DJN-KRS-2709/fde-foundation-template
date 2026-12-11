# Lab 1: Pilot autopsy

Module 1 of 4 · 30 minutes · individual. You run this lab on your own laptop, then compare with your group.

## Goal

Find every reason ClaimPilot never reached production, with evidence, and sort each reason into a model problem or a deployment problem.

## Start

Say this to your coding agent: **Let's start Lab 1**

The agent reads this file and the files below, proposes a short plan, and waits. Read the plan, then say **Go**.

## Files the agent reads

- `lab-kit/00-START-HERE.md`
- `lab-kit/lab-1-pilot-autopsy/vendor-pilot-report.md`
- `lab-kit/lab-1-pilot-autopsy/adjuster-interviews.md`
- `lab-kit/lab-1-pilot-autopsy/pilot-usage-weekly.csv`
- `lab-kit/lab-1-pilot-autopsy/steering-minutes.md`

## Your 30 minutes

| Time | What you do |
|---|---|
| 5 min | Say Let's start Lab 1, read the plan, say Go |
| 10 min | Read the answer, run the self-check |
| 10 min | Your human checkpoint |
| 5 min | Compare with your group |

## Step 1. Run prompt

The agent runs this when you say Go. You can also paste it yourself.

```text
You are helping me run a pilot autopsy for Kestrel Mutual. Read lab-kit/00-START-HERE.md and the four ClaimPilot files in lab-kit/lab-1-pilot-autopsy/.

Task: find every reason ClaimPilot never reached production.

For each reason, give me one table row with:
1. The reason, in one sentence.
2. The evidence: the file name and the exact words from that file.
3. The type: MODEL (the AI could not do the task) or DEPLOYMENT (access, data, ownership, success criteria, sign-off or adoption).
4. What a forward deployed pod would have done differently in week 1.

Rules:
- Use only those files. If something is not in the files, write "not in the files".
- Quote the evidence word for word. Do not paraphrase it.
- After the table, write one line: the number of MODEL reasons and the number of DEPLOYMENT reasons.
- Do not recommend a vendor or a tool.
- Save the table and the count line to outputs/01-pilot-autopsy/first-pass.md.
```

## Step 2. Self-check, same session

When the first answer is saved, say **Self-check**, or paste this. Stay in the same session.

```text
Now check your own answer before I review it.
1. Re-read every quote against the files. If you cannot find a quote word for word, fix it or remove the row.
2. For every row you labeled MODEL, argue the opposite case in one line. Change the label if the opposite case is stronger.
3. List anything in the files you did not use that could change the count.
Save the corrected answer to outputs/01-pilot-autopsy/self-checked.md in the same format, followed by two lines on what you changed and why. Leave first-pass.md as it is.
Last, add one change to my first prompt that would have got the corrected answer the first time, under the heading Better prompt.
```

## Step 3. Human checkpoint

The AI did the reading and the first pass. The call is yours. Write it in `outputs/01-pilot-autopsy/my-call.md`.

- [ ] Open the files yourself and check three quotes at random. Are they word for word?
- [ ] Look at the MODEL rows. Do you agree, or is it a missing rule or missing data?
- [ ] Write one sentence for the steering group, starting with: ClaimPilot stalled because...
- [ ] Compare with your group: did anyone find a reason you missed?

## Outputs

| Path | What it holds |
|---|---|
| `outputs/01-pilot-autopsy/first-pass.md` | The agent's first answer, saved before any checking |
| `outputs/01-pilot-autopsy/self-checked.md` | The corrected answer, what changed, and a better prompt |
| `outputs/01-pilot-autopsy/my-call.md` | Your human checkpoint: what you verified and the call you made |

## Commit

Work on a branch named `lab-1-yourname` (your first name in place of yourname). When your call is written:

```bash
git add outputs/01-pilot-autopsy
git commit -m "Lab 1: Pilot autopsy"
```

Compare first-pass.md with self-checked.md in the debrief. What changed, and would you have caught it yourself?
