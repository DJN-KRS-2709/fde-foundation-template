# Lab 2: Build ClaimPilot Triage v1

Module 2 of 4 · 30 minutes · individual. You build on your own laptop, in your own repo, then compare with your group.

## Goal

Turn your spec into a working ClaimPilot Triage app on localhost: a triage queue, a Claim Inspector with a rule trace and the note reader, and a team lead signature, running on the vendor's pilot engine as v1, unchanged, so Lab 3 can measure it.

## Start

Say this to your coding agent: **Let's start Lab 2**

The agent reads this file and the files below, proposes a short plan, and waits. Read the plan, then say **Go**.

## Files the agent reads

- `specs/triage-spec.md`
- `AGENTS.md`
- `docs/ui-guide.md`
- `kestrel/rules/`
- `data/claims.json`
- `src/engine/vendor-v1.js`
- `src/`

## Your 30 minutes

| Time | What you do |
|---|---|
| 3 min | Say Let's start Lab 2, read the plan, say Go |
| 12 min | The agent builds. Open localhost when it says so |
| 5 min | Say Self-check |
| 7 min | Your human checkpoint: test three claims |
| 3 min | Compare screens with your group |

## Step 1. Run prompt

```text
Build ClaimPilot Triage v1 from specs/triage-spec.md. First read AGENTS.md, docs/ui-guide.md, kestrel/rules/ and the starter app in src/. The app already loads Kestrel's 24 Storm Ilse claims.

1. Engine v1. Copy the vendor's pilot engine, src/engine/vendor-v1.js, into src/engine/decide.js exactly as it is. Do not fix it yet: Lab 3 measures it first. Keep ENGINE_VERSION "v1". List in one line each where it differs from my spec, under a heading Gaps for Lab 3.

2. Triage queue. Run the engine on every claim. Show the decision and the main rule in each row, the decision counts in the KPI cards, and filters for decision and claim type.

3. Claim Inspector. When I click a claim, show its facts, the decision with its rules and memo, the rule trace with the deciding rule on top, and a Test this claim live panel where I can flip a fact, for example the river flood add-on or IBAN verified, and see the decision change. Show the note reader's answer for the claim (claim.extracted: water source, habitable, confidence) with its Live LLM or Recorded run badge from src/lib/llm.js.

4. Team lead signature. On an approved claim, add a Sign €1,500 as team lead button. Signing stamps the claim, lowers Ready to approve by one and adds a line with the time to an audit log.

Use the components in src/ui/kit.jsx and the classes in src/styles.css, so it looks like one product. When it builds, run npm run build, then tell me the address to open.
```

## Step 2. Self-check

Say **Self-check** in the same session, or paste this:

```text
Check your own build before I test it.
1. Run npm run build and fix any error.
2. Walk through SOP-1 to SOP-8 and CR-1 to CR-6 in kestrel/rules/. For each one, say where the engine handles it, or say plainly that it does not. Do not fix anything in the engine.
3. Pick three claims from data/claims.json that should get three different decisions. Say what the engine returns for each, and why.
Save it to outputs/02-build/self-check.md. Do not run npm run eval yet, that is Lab 3. Last, add one change to my first prompt that would have got it right the first time, under the heading Better prompt.
```

## Step 3. Human checkpoint

The AI did the building and the first check. The call is yours. Write it in `outputs/02-build/my-call.md`.

- Open the app on localhost. Click three claims and check each decision against the SOP yourself.
- In Test this claim live, flip the river flood add-on on a river claim. Does the decision change the way the SOP says? Note every gap you find for Lab 3.
- Sign one approved claim as team lead. Did Ready to approve drop by one, and did the audit log get a line?
- Write in my-call.md: would you let a team lead sign from this screen? What is missing?
- Compare screens with your group. Whose inspector is clearest, and why?

## What this lab changes in your repo

| Path | What it holds |
|---|---|
| `src/engine/decide.js` | The vendor's engine as v1, unchanged, ENGINE_VERSION v1 |
| `src/App.jsx and src/features/` | The triage queue, the Claim Inspector, the signature and the audit log |
| `outputs/02-build/self-check.md` | Where each SOP rule lives in the code, and the better prompt |
| `outputs/02-build/my-call.md` | Your call on the screen |

## Commit

Say **Done**. The agent commits this lab's changes on your branch `lab-2-yourname` with the message `Lab 2: Build ClaimPilot Triage v1`.
