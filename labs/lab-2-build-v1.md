# Lab 2: Build ClaimPilot Triage v1

Module 2 of 4 · 30 minutes · individual. You build on your own laptop, in your own repo, then compare with your group.

## Goal

Turn your spec into a working ClaimPilot Triage app on localhost: a triage queue, a Claim Inspector with a rule trace, and a decision engine that cites Kestrel's SOP.

## Start

Say this to your coding agent: **Let's start Lab 2**

The agent reads this file and the files below, proposes a short plan, and waits. Read the plan, then say **Go**.

## Files the agent reads

- `specs/triage-spec.md`
- `AGENTS.md`
- `docs/ui-guide.md`
- `kestrel/rules/`
- `data/claims.json`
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

1. Decision engine. Implement decide(claim) in src/engine/decide.js exactly as the spec says, following the contract at the top of the file. Plain JavaScript, no React. Return the decision, the amount, the SOP rules it used, a memo of at most three sentences, and one check per rule for the rule trace. Set ENGINE_VERSION to "v1".

2. Triage queue. Run the engine on every claim. Show the decision and the main rule in each row, the decision counts in the KPI cards, and filters for decision and claim type.

3. Claim Inspector. When I click a claim, show its facts, the decision with its rules and memo, the rule trace, and a Test this claim live panel where I can flip a fact, for example the river flood add-on or IBAN verified, and see the decision change.

Use the components in src/ui/kit.jsx and the classes in src/styles.css, so it looks like one product. Keep the safe default: if a rule is unclear, ESCALATE. When it builds, run npm run build, then tell me the address to open.
```

## Step 2. Self-check

Say **Self-check** in the same session, or paste this:

```text
Check your own build before I test it.
1. Run npm run build and fix any error.
2. Walk through SOP-1 to SOP-8 and CR-1 to CR-5 in kestrel/rules/. For each one, say where the code handles it, or say that it does not.
3. Pick three claims from data/claims.json that should get three different decisions. Say what the engine returns for each, and why.
Save it to outputs/02-build/self-check.md. Do not run npm run eval yet, that is Lab 3. Last, add one change to my first prompt that would have got it right the first time, under the heading Better prompt.
```

## Step 3. Human checkpoint

The AI did the building and the first check. The call is yours. Write it in `outputs/02-build/my-call.md`.

- Open the app on localhost. Click three claims and check each decision against the SOP yourself.
- In Test this claim live, flip the river flood add-on on a river claim. Does the decision change the way the SOP says?
- Write in my-call.md: would you let a team lead sign from this screen? What is missing?
- Compare screens with your group. Whose inspector is clearest, and why?

## What this lab changes in your repo

| Path | What it holds |
|---|---|
| `src/engine/decide.js` | Your decision engine, ENGINE_VERSION v1 |
| `src/App.jsx and src/features/` | The triage queue and the Claim Inspector |
| `outputs/02-build/self-check.md` | Where each SOP rule lives in the code, and the better prompt |
| `outputs/02-build/my-call.md` | Your call on the screen |

## Commit

Say **Done**. The agent commits this lab's changes on your branch `lab-2-yourname` with the message `Lab 2: Build ClaimPilot Triage v1`.
