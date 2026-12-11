# Lab 4: Go or no-go, then your readout

Module 4 of 4 · 30 minutes · individual. You run this lab on your own laptop, then compare with your group.

## Goal

Apply the agreed go-live rule to two weeks of production shadow mode, then pull all your earlier lab outputs into one HTML Final Certification Presentation, with a source behind every number.

## Start

Say this to your coding agent: **Let's start Lab 4**

The agent reads this file and the files below, proposes a short plan, and waits. Read the plan, then say **Go**.

## Files the agent reads

- `lab-kit/00-START-HERE.md`
- `lab-kit/lab-4-shadow-readout/shadow-log.csv`
- `lab-kit/lab-4-shadow-readout/cost-and-latency.csv`
- `lab-kit/lab-4-shadow-readout/go-no-go-criteria.md`
- `lab-kit/lab-4-shadow-readout/readout-template.md`

## Your earlier work the agent also reads

Labs are cumulative. If one of these is missing, the agent stops and tells you which lab to finish first.

- `outputs/01-pilot-autopsy/self-checked.md`
- `outputs/01-pilot-autopsy/my-call.md`
- `outputs/02-pick-the-problem/self-checked.md`
- `outputs/02-pick-the-problem/my-call.md`
- `outputs/03-evals/self-checked.md`
- `outputs/03-evals/my-call.md`

## Your 30 minutes

| Time | What you do |
|---|---|
| 5 min | Say Let's start Lab 4, read the plan, say Go |
| 10 min | Read the presentation, then run the self-check |
| 10 min | Your human checkpoint: spot check, then present aloud |
| 5 min | Compare with your group |

## Step 1. Run prompt

The agent runs this when you say Go. You can also paste it yourself.

```text
You are the forward deployed PM preparing the final readout for Kestrel Mutual's emergency advance agent. This lab builds on my earlier labs, so read all of it first:
- lab-kit/00-START-HERE.md
- outputs/01-pilot-autopsy/self-checked.md and my-call.md: why ClaimPilot stalled
- outputs/02-pick-the-problem/self-checked.md and my-call.md: the idea I picked, with its trigger, inputs and done
- outputs/03-evals/self-checked.md and my-call.md: the acceptance criteria, the first-run score and the critical errors
- the four files in lab-kit/lab-4-shadow-readout/: two weeks of production shadow mode on live claims, cost and latency, the go-live criteria agreed on day 1, and the readout template
If any of my outputs files is missing, stop and tell me which lab to finish first.

Step 1. Count, for each claim_type and each shadow_week: the number of claims, the number where agent and handler matched, and the number of critical errors. Show it as a table.

Step 2. Apply each of the four go-live criteria to each claim type. Mark every criterion pass or fail, and give the decision per claim type: go live, or stay in shadow.

Step 3. Recommend what switches on first, and write a one-sentence rollback rule with a number in it.

Step 4. Build my Final Certification Presentation as one self-contained HTML file, with no files or scripts from the internet. It needs a visible Previous and Next button, left and right arrow keys, and a slide counter. Seven slides:
1. Where we started: why ClaimPilot stalled (Lab 1), the idea we picked with its trigger, inputs and done (Lab 2), and the acceptance criteria and first-run score (Lab 3).
2 to 7. The six lines of the readout template, one per slide.
Print the file name of the source under every number, in small text. Every number must come from the files above. If a number is not in them, leave it out. Do not round counts into percentages without showing the counts. Read aloud, it must finish in under five minutes.

Use only those files.

Save the counts, decisions and rollback rule to outputs/04-readout/first-pass.md, and the presentation to outputs/04-readout/readout.html.
```

## Step 2. Self-check, same session

When the first answer is saved, say **Self-check**, or paste this. Stay in the same session.

```text
Now check your own answer before I review it.
1. Recount Step 1 from the CSV. Show the counts again and fix anything that changed.
2. For each claim type, show which criterion decided it.
3. Open readout.html and list every number on every slide with the file it came from. Fix or remove any number you cannot trace.
4. Check that slide 1 matches my Lab 1, 2 and 3 outputs and adds nothing new.
5. Read the presentation as the Head of Claims. What question would she ask first? Add the answer if it fits.
First copy the draft to outputs/04-readout/readout-first-pass.html. Then save the corrected presentation over outputs/04-readout/readout.html.
Save the corrected answer to outputs/04-readout/self-checked.md in the same format, followed by two lines on what you changed and why. Leave first-pass.md as it is.
Last, add one change to my first prompt that would have got the corrected answer the first time, under the heading Better prompt.
```

## Step 3. Human checkpoint

The AI did the reading and the first pass. The call is yours. Write it in `outputs/04-readout/my-call.md`.

- [ ] Filter shadow-log.csv to river_flood, week 2. Count the matches and critical errors yourself.
- [ ] Open readout.html in your browser and step through it with the arrow keys. Spot check three numbers against the files named under them.
- [ ] Present it aloud with a timer. Under five minutes? Cut any slide you stumbled on.
- [ ] Decide: would you sign the go-live as the Head of Claims? Write one line.
- [ ] Compare with your group: did you switch on the same claim types?

## Outputs

| Path | What it holds |
|---|---|
| `outputs/04-readout/first-pass.md` | The agent's first answer, saved before any checking |
| `outputs/04-readout/readout.html` | Your Final Certification Presentation, one HTML file, built from your outputs 01 to 03 and checked in the same chat |
| `outputs/04-readout/readout-first-pass.html` | The first draft of the presentation, kept for the debrief |
| `outputs/04-readout/self-checked.md` | The corrected answer, what changed, and a better prompt |
| `outputs/04-readout/my-call.md` | Your human checkpoint: what you verified and the call you made |

## Commit

Work on a branch named `lab-4-yourname` (your first name in place of yourname). When your call is written:

```bash
git add outputs/04-readout
git commit -m "Lab 4: Go or no-go, then your readout"
```

Compare first-pass.md with self-checked.md in the debrief. What changed, and would you have caught it yourself?

## After this lab: your live Certification Presentation

Live, 3 to 5 minutes plus 3 minutes of questions. You present the HTML readout you built in Lab 4, from your own repo outputs 01 to 04. Delivered right after Module 4 in person, or within 7 days online, in a short live slot outside the four contact hours (proposed).

| Criterion (0 to 4) | What a 4 looks like |
|---|---|
| Outcome and number | Opens with the workflow, the promise and the number that moves, taken from your Lab 2 output |
| Traceable evidence | Every number names its source file in your repo, and a spot check of three finds no gap |
| Judgment | Ready and not ready are called by claim type, with the critical errors named from Labs 3 and 4 |
| Decision and ask | What switches on first, a rollback rule with a number, and one ask with a date |
| Delivery and Q&A | Finishes in 3 to 5 minutes, then answers two questions without inventing a number |

Scored 0 to 4 on five criteria. Pass: 14 of 20, with no criterion at 0. One retake is included.
