# Lab 1: Diagnose and scope

Module 1 of 4 · 30 minutes · individual. You build on your own laptop, in your own repo, then compare with your group.

## Goal

Find why Kestrel's vendor pilot ClaimPilot stalled, pick the one workflow worth building, and write the build spec that Labs 2 to 4 build and test against.

## Start

Say this to your coding agent: **Let's start Lab 1**

The agent reads this file and the files below, proposes a short plan, and waits. Read the plan, then say **Go**.

## Files the agent reads

- `kestrel/00-START-HERE.md`
- `kestrel/pilot/`
- `kestrel/discovery/`
- `kestrel/rules/sop-emergency-advance.md`
- `kestrel/rules/compliance-rules.md`
- `specs/README.md`

## Your 30 minutes

| Time | What you do |
|---|---|
| 5 min | Say Let's start Lab 1, read the plan, say Go |
| 10 min | Read the autopsy and the spec, then say Self-check |
| 10 min | Your human checkpoint |
| 5 min | Compare with your group |

## Step 1. Run prompt

```text
You are the forward deployed engineer in a pod at Kestrel Mutual's Utrecht claims hub. Read kestrel/00-START-HERE.md, everything in kestrel/pilot/ and kestrel/discovery/, and both rules files in kestrel/rules/.

Do three things, in order.

1. Pilot autopsy. List every reason ClaimPilot never reached production. One table row per reason: the reason in one sentence, the file and the exact words from it, and the type: MODEL (the AI could not do the task) or DEPLOYMENT (access, data, ownership, success criteria, sign-off or adoption). End with one line that counts each type.

2. Pick the workflow. Score the board's four ideas in kestrel/discovery/candidate-use-cases.md in one short table: can an agent do it well, should we build it, and what simpler answer might win. Recommend one, and write a two-line no for each of the other three.

Save 1 and 2 to outputs/01-diagnose/autopsy.md.

3. Write the build spec for Storm Emergency Advance Triage in specs/triage-spec.md, using the headings in specs/README.md. Cite the SOP or compliance rule number for every rule. Include the three decisions (APPROVE the €1,500 advance, ESCALATE to an adjuster, DECLINE), the order of precedence, the claim fields each rule reads in data/claims.json, the critical errors C1 to C5, and what the screens must show.

Rules: use only the files in this repo. If something is not there, write "not in the files". Quote evidence word for word. Do not write any code yet.
```

## Step 2. Self-check

Say **Self-check** in the same session, or paste this:

```text
Check your own work before I review it.
1. Re-read every quote in outputs/01-diagnose/autopsy.md against the files. Fix or remove any you cannot find word for word.
2. Read specs/triage-spec.md next to kestrel/rules/sop-emergency-advance.md, rule by rule. List any rule, field or precedence step you missed or got wrong, and fix the spec.
3. Name the two places where a builder is most likely to get this spec wrong, and make the spec clearer there.
Save what you changed and why to outputs/01-diagnose/self-check.md. Last, add one change to my first prompt that would have got it right the first time, under the heading Better prompt.
```

## Step 3. Human checkpoint

The AI did the building and the first check. The call is yours. Write it in `outputs/01-diagnose/my-call.md`.

- Open the files and check two autopsy quotes yourself. Are they word for word?
- Read the spec's order of precedence next to the SOP. Would a team lead sign off on it?
- Write in my-call.md: one sentence for the steering group (ClaimPilot stalled because...), and why triage beats the other three ideas.
- Compare with your group: did anyone's spec catch a rule yours missed?

## What this lab changes in your repo

| Path | What it holds |
|---|---|
| `specs/triage-spec.md` | The build spec Labs 2 to 4 build and test against |
| `outputs/01-diagnose/autopsy.md` | The pilot autopsy and the scored four ideas |
| `outputs/01-diagnose/self-check.md` | What the self-check changed, and the better prompt |
| `outputs/01-diagnose/my-call.md` | Your call, in your words |

## Commit

Say **Done**. The agent commits this lab's changes on your branch `lab-1-yourname` with the message `Lab 1: Diagnose and scope`.
