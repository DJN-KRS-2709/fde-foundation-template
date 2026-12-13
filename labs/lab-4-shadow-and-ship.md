# Lab 4: Shadow mode, go-live and ship

Module 4 of 4 · 30 minutes · individual. You build on your own laptop, in your own repo, then compare with your group.

## Goal

Add a Shadow mode and go-live tab inside ClaimPilot Triage: agreement with handlers by claim type, your eval results, cost and speed, the rollback rule with a kill switch, and the ask. Then add a one-page Go-Live and Handover Brief the Head of Claims can print and sign, and demo it all live.

## Start

Say this to your coding agent: **Let's start Lab 4**

The agent reads this file and the files below, proposes a short plan, and waits. Read the plan, then say **Go**.

## Files the agent reads

- `kestrel/rules/go-live-rule.md`
- `kestrel/rules/compliance-rules.md`
- `data/shadow-log.json`
- `data/ops.json`
- `specs/triage-spec.md`
- `outputs/03-evals/`
- `public/eval-report.json`
- `public/eval-history.json`
- `public/eval-report-holdout.json`
- `src/`

## Your 30 minutes

| Time | What you do |
|---|---|
| 3 min | Say Let's start Lab 4, read the plan, say Go |
| 12 min | The agent builds the tab, the kill switch and the Go-Live Brief |
| 5 min | Say Self-check |
| 7 min | Your go or no-go call, print the brief, and a timed practice run |
| 3 min | Compare calls. Optional: ship to Vercel |

## Step 1. Run prompt

```text
Add a Shadow mode and go-live tab to ClaimPilot Triage. First read kestrel/rules/go-live-rule.md, kestrel/rules/compliance-rules.md, data/shadow-log.json and data/ops.json.

1. Add a second item to the sidebar and a new screen in src/features/. Run my engine on every claim in data/shadow-log.json and compare it with the handler's decision. Per claim type, show agreement with its 95% confidence interval, safe deferrals (my engine escalated, the handler then decided) apart from disagreements, critical errors counted from the claim facts against C1 to C5 whenever my engine approves, the human critical errors the handlers made, the number of claims, and the eval result per claim type from public/eval-report.json and public/eval-report-holdout.json.

2. Apply all four conditions of the go-live rule in kestrel/rules/go-live-rule.md per claim type, including zero critical errors in the latest eval. Show GO, STAYS IN SHADOW or STAYS HUMAN, with the reason for each.

3. Show my eval history from public/eval-history.json as a small v1 to v2 chart with the jump and the held-out result next to it. Show cost and speed per claim, and the 24-hour promise: the share of shadow claims decided within 24 hours today (handler hours_to_decision) and with ClaimPilot (approvals and declines wait for a team lead, escalations still take the handler's time).

4. Add a kill switch for each claim type (CR-5). When one is off, every claim of that type goes to a handler and a banner says so. Remember the settings in the browser, and say on screen that this is a local stand-in for the server-side switch.

5. End the screen with the ask for the Head of Claims, written from the results.

6. Add a third sidebar item, Go-Live Brief: one printable page for the Head of Claims, built from the same numbers, my spec in specs/triage-spec.md and my eval runs (the golden set before and after, the held-out set, and the critical safety failures I fixed from outputs/03-evals/v1-eval.txt). Show the recommendation (GO, CONDITIONAL GO or NO-GO) with the decision date from data/shadow-log.json, the gate per claim type with agreement and its interval, safe deferrals, critical errors, the eval, cost and the 24-hour promise, the authority boundary (the engine recommends, a named team lead signs every payment, CR-1; a handler confirms every decline, CR-6), known limitations, the rollback rule, a sign-off line with GO / CONDITIONAL GO / NO-GO and the named kill switch owner, and five lines under Remaining before full handover: customer repo and credentials ownership, CI evals and drift alerts, an incident runbook, role-based training and hypercare, and a supervised customer run. Add a Print / Save PDF button that calls window.print(), with print styles so it prints as one clean A4 page. Save the same brief as text in outputs/04-go-live-brief.md.

Every number on the screen must come from a file in this repo or be measured in the browser. Use src/ui/kit.jsx and src/styles.css. Run npm run build when you are done.
```

## Step 2. Self-check

Say **Self-check** in the same session, or paste this:

```text
Check the tab before I demo it.
1. For every number on the Shadow mode screen, name the file or the calculation it comes from. Remove any number you cannot trace.
2. Recount agreement for one claim type straight from data/shadow-log.json and compare it with the screen.
3. Turn one claim type's kill switch off and on. Confirm the queue sends only that type to a handler while it is off.
4. Test the rule the other way: swap in an engine that approves everything and confirm every claim type fails the gate on critical errors. Put my engine back.
5. Compare the Go-Live Brief with the Shadow tab and outputs/04-go-live-brief.md. Every gate and number must match, and the print preview must fit one page.
Save it to outputs/04-ship/self-check.md. Last, add one change to my first prompt that would have got it right the first time, under the heading Better prompt.
```

## Step 3. Human checkpoint

The AI did the building and the first check. The call is yours. Write it in `outputs/04-ship/my-call.md`.

- Make the go or no-go call yourself for each claim type, and write it in my-call.md with the reason.
- Print the Go-Live Brief to PDF. Would the Head of Claims sign it as it is? Fix any line you could not defend.
- Practice your 3 to 5 minute demo out loud with a timer: queue, inspector, the v1 to v2 jump, the shadow tab, the kill switch, the ask.
- Optional: ship it to Vercel and write your live URL in my-call.md.
- Compare go or no-go calls with your group.

## What this lab changes in your repo

| Path | What it holds |
|---|---|
| `src/features/ and src/App.jsx` | The Shadow mode and go-live tab, the Go-Live Brief, and a kill switch per claim type |
| `outputs/04-go-live-brief.md` | The one-page Go-Live and Handover Brief, the same as the printed page |
| `outputs/04-ship/self-check.md` | Where every number comes from, and the better prompt |
| `outputs/04-ship/my-call.md` | Your go or no-go per claim type, and your URL if you shipped |

## Optional: ship it to a live URL (about 2 minutes)

1. Run npm run eval once more, so public/eval-report.json has your latest numbers.
2. Bring your work onto main in your own repo: git checkout main, then git merge lab-4-yourname, then git push.
3. Go to vercel.com/new, choose Import next to your fde-foundation repository, and click Deploy. Vercel detects Vite on its own: no settings to change, no database, and no key (the live URL shows the note reader's Recorded run).
4. About a minute later you have a live URL. localhost works exactly the same for the demo.

## Then: your Live Certification Product Demo

Live, 3 to 5 minutes plus 3 minutes of questions. You demo the ClaimPilot Triage app you built in Labs 1 to 4, from your own repo, on localhost or your own Vercel URL.

| Criterion (0 to 4) | What a 4 looks like |
|---|---|
| Problem and spec | Opens with Kestrel's promise, 24 hours against 11 days, names the one workflow, and shows the spec the app was built against |
| Working product | Live on localhost or a Vercel URL: the triage queue, the Claim Inspector with its rule trace, and one fact changed on a claim live |
| Evals, v1 to v2 | Shows the v1 score and its critical safety failures, what was fixed and why, the v2 score and the held-out result |
| Go or no-go and kill switch | Calls go-live by claim type from the Shadow tab against the agreed rule, flips one claim type's kill switch to show rollback, and leaves the one-page Go-Live Brief |
| Ask and Q&A | Ends on one ask with a date, finishes in 3 to 5 minutes, then answers two questions without inventing a number |

Scored 0 to 4 on five criteria. Pass: 14 of 20, with no criterion at 0. One retake is included.

## Commit

Say **Done**. The agent commits this lab's changes on your branch `lab-4-yourname` with the message `Lab 4: Shadow mode, go-live and ship`.
