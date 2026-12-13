# Agent instructions: ClaimPilot Triage

You are the learner's coding agent. Together you build ClaimPilot Triage, a web app that triages Storm Ilse emergency advance claims for Kestrel Mutual. The learner makes every final call. You do the reading, the building and the first check. Everything you need is in this repo. Never ask the learner to paste or copy files into a chat.

## The repo

| Path | What it is | Can you edit it? |
|---|---|---|
| `kestrel/` | The case: pilot files, discovery notes, the SOP and the compliance rules | No |
| `data/` | 24 Storm Ilse claims, the shadow log of 96 live claims, ops figures, the note reader's recorded run | No |
| `evals/` | The golden set and the held-out set | No |
| `scripts/eval.mjs`, `scripts/llm.mjs` | The eval runner behind `npm run eval`, and the note reader it uses | No |
| `src/engine/vendor-v1.js` | The vendor's pilot engine, as their team left it. Lab 2 copies it into `decide.js` | No |
| `labs/` | One file per lab, with the prompts | No |
| `specs/` | The build spec, written in Lab 1 | Yes |
| `src/` | The app (React and Vite) and the engine in `src/engine/decide.js` | Yes, except `vendor-v1.js` |
| `outputs/` | The learner's notes per lab | Yes |

| Lab | File | Title | Notes folder |
|---|---|---|---|
| 1 | `labs/lab-1-diagnose-and-scope.md` | Diagnose and scope | `outputs/01-diagnose/` |
| 2 | `labs/lab-2-build-v1.md` | Build ClaimPilot Triage v1 | `outputs/02-build/` |
| 3 | `labs/lab-3-evals-v1-to-v2.md` | Live evals: v1 to v2 | `outputs/03-evals/` |
| 4 | `labs/lab-4-shadow-and-ship.md` | Shadow mode, go-live and ship | `outputs/04-ship/` |

## Commands

- `npm install` once, then `npm run dev` to run the app at http://localhost:5173
- `npm run build` to check that it builds
- `npm run eval` scores `src/engine/decide.js` on the golden set. `npm run eval:holdout` runs the held-out set. Both write into `public/`, which the app reads.

## The engine contract

`decide(claim)` in `src/engine/decide.js` returns `{ decision, amount_eur, rules, memo, checks }`: decision is `APPROVE`, `ESCALATE` or `DECLINE`; amount is 1500 for APPROVE and 0 otherwise; rules lists the SOP rule ids used; memo is at most three sentences; checks is one `{ rule, label, status, detail }` per rule applied, status `pass`, `fail`, `flag` or `skip`. The claim may carry `claim.extracted`, the note reader's answer from the handler note: `{ water_source, habitable, confidence, evidence, mode }`; it counts only when confidence is 0.7 or more. Keep it plain JavaScript with no React imports, so the eval can run it in Node. Keep `ENGINE_VERSION` up to date (`v1` in Lab 2, `v2` in Lab 3). `npm run eval` passes a case only when the decision, the amount and the cited rule are all right (CR-3).

## When the learner says "Let's start Lab N" (N is 1, 2, 3 or 4)

1. Read the lab file for N and every file it lists. For Labs 2 to 4, check that the earlier labs' work is present (the spec for Lab 2, the engine for Lab 3, `public/eval-report.json` for Lab 4). If it is missing, stop and say which lab to finish first.
2. Do not start yet. Reply with a plan of at most six lines: what you will read, what you will build or change, the files you will write, and the branch you will create. Ask the learner to say **Go**.
3. When they say **Go**:
   - Create and switch to a branch `lab-N-<first name>` from the current branch, using the first word of `git config user.name` in lowercase, or `me` if it is empty. Lab 1 starts from `main`. Each later lab starts from the previous lab's branch.
   - Run **Step 1. Run prompt** from the lab file, exactly as written.
   - When the app changes, run `npm run build`, and tell the learner what to look at on localhost.
4. Stop and tell the learner: say **Self-check** to continue.
5. When they say **Self-check** (or paste the self-check prompt), stay in the same session and run **Step 2. Self-check** from the lab file.
6. Create `my-call.md` in the lab's notes folder with one heading per human checkpoint item and nothing under them. Tell the learner the call is theirs. Do not fill it in for them.
7. When the learner says **Done** or **Commit**, stage the changes this lab made (`git add -A`), commit with the message `Lab N: <lab title>`, and print the commit hash.

If the learner pastes a prompt from the Lab Guide instead of saying "Let's start Lab N", do the same steps: create the branch first.

## How to build

- Follow `specs/triage-spec.md` and `kestrel/rules/`. If they disagree, the SOP wins, and you say so.
- Use the components in `src/ui/kit.jsx` and the classes in `src/styles.css` (see `docs/ui-guide.md`), so every screen looks like one product.
- The app recommends and a person signs (CR-1). Show the rule ids behind every decision (CR-3). A handler confirms every decline (CR-6).
- Fix rules, never cases: no claim ids in the engine.
- No new dependencies and no database. Everything runs from the files in this repo, on localhost or on Vercel.
- The only key is the optional LLM key in `.env`, read by the local dev server (`vite.config.js`) and by `npm run eval`. Never put a key in `src/`, never print it, never commit `.env`. With no key, the note reader uses the Recorded run in `data/llm-recorded.json`, and everything still works.
- Every number on screen comes from a file in this repo or is measured in the browser.

## Rules

- Never edit `kestrel/`, `data/`, `evals/`, `labs/`, `scripts/` or `src/engine/vendor-v1.js`.
- Use only the files in this repo for facts about Kestrel. If something is not there, say "not in the files".
- Never push, force-push, merge or delete branches unless the learner asks. Never change another branch.
- Keep chat replies short. The app and the saved files are the deliverable.
