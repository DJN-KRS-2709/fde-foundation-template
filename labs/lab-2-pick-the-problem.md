# Lab 2: Four ideas, one pod

Module 2 of 4 · 30 minutes · individual. You run this lab on your own laptop, then compare with your group.

## Goal

Score the board's four ideas on whether they are agent-shaped and worth building, size the volume from the telemetry, pick one, and write the 'no' for the other three.

## Start

Say this to your coding agent: **Let's start Lab 2**

The agent reads this file and the files below, proposes a short plan, and waits. Read the plan, then say **Go**.

## Files the agent reads

- `lab-kit/00-START-HERE.md`
- `lab-kit/lab-2-pick-the-problem/candidate-use-cases.md`
- `lab-kit/lab-2-pick-the-problem/hub-telemetry-daily.csv`
- `lab-kit/lab-2-pick-the-problem/shadowing-notes.md`

## Your earlier work the agent also reads

Labs are cumulative. If one of these is missing, the agent stops and tells you which lab to finish first.

- `outputs/01-pilot-autopsy/self-checked.md`
- `outputs/01-pilot-autopsy/my-call.md`

## Your 30 minutes

| Time | What you do |
|---|---|
| 5 min | Say Let's start Lab 2, read the plan, say Go |
| 10 min | Read, then run the self-check |
| 10 min | Your human checkpoint |
| 5 min | Compare with your group |

## Step 1. Run prompt

The agent runs this when you say Go. You can also paste it yourself.

```text
You are the forward deployed PM in a pod embedded at Kestrel Mutual's claims hub. The board sent four ideas and the pod can build one. Read lab-kit/00-START-HERE.md and the three files in lab-kit/lab-2-pick-the-problem/: the ideas, three weeks of hub telemetry and the shadowing notes. Also read my Lab 1 work: outputs/01-pilot-autopsy/self-checked.md and my-call.md. Treat the reasons ClaimPilot stalled as constraints on every idea. If those files are missing, stop and tell me.

Step 1. For each idea, say whether a simpler answer would do the job better: an existing product, a prediction model, or plain code. One line each.

Step 2. Score each idea on these ten checks. Answer Yes, No or Unsure, with one line of evidence from the files:
Can an agent do it well: orchestration across steps and systems, judgment on context or policy, steerability from a written procedure, verifiable output, a definable trigger, inputs and done.
Should we build it: measurable business value, volume and frequency, error tolerance, compensating controls, durability over the next year.

Step 3. From the telemetry, add up the claims that flagged the home as uninhabitable over the 21 days. Show the sum.

Step 4. Recommend one idea. Write its trigger, its inputs and what done looks like, one sentence each.

Step 5. For each of the other three ideas, write a two-line note to the person who asked for it: why not now, and what would have to be true to revisit it.

Use only those files. Where the files do not say, answer Unsure.

Save your full answer to outputs/02-pick-the-problem/first-pass.md.
```

## Step 2. Self-check, same session

When the first answer is saved, say **Self-check**, or paste this. Stay in the same session.

```text
Now check your own answer before I review it.
1. Recalculate the uninhabitable total from the CSV. List the daily numbers you added, then the sum. Fix the total if it changed.
2. Every Yes needs evidence from the files. Change any Yes without evidence to Unsure.
3. Make the strongest case for the idea you ranked second. Does it beat your pick? Say why or why not.
4. Read each 'no' note as the person who asked for it. Rewrite any note that sounds dismissive.
Save the corrected answer to outputs/02-pick-the-problem/self-checked.md in the same format, followed by two lines on what you changed and why. Leave first-pass.md as it is.
Last, add one change to my first prompt that would have got the corrected answer the first time, under the heading Better prompt.
```

## Step 3. Human checkpoint

The AI did the reading and the first pass. The call is yours. Write it in `outputs/02-pick-the-problem/my-call.md`.

- [ ] Open hub-telemetry-daily.csv in a spreadsheet and sum the uninhabitable column yourself. Does it match?
- [ ] Read the trigger, inputs and done. Would you sign them as the Head of Claims?
- [ ] Read one 'no' note out loud. Would the COO accept it?
- [ ] Compare with your group: did everyone pick the same idea? If not, which check made the difference?

## Outputs

| Path | What it holds |
|---|---|
| `outputs/02-pick-the-problem/first-pass.md` | The agent's first answer, saved before any checking |
| `outputs/02-pick-the-problem/self-checked.md` | The corrected answer, what changed, and a better prompt |
| `outputs/02-pick-the-problem/my-call.md` | Your human checkpoint: what you verified and the call you made |

## Commit

Work on a branch named `lab-2-yourname` (your first name in place of yourname). When your call is written:

```bash
git add outputs/02-pick-the-problem
git commit -m "Lab 2: Four ideas, one pod"
```

Compare first-pass.md with self-checked.md in the debrief. What changed, and would you have caught it yourself?
