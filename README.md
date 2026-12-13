# ClaimPilot Triage: FDE Foundation starter repo

This is the repo you build in for all four Foundation labs. By the end it is a working web app that triages Kestrel Mutual's Storm Ilse emergency advance claims, with live evals, a Shadow mode and go-live tab, a kill switch and a one-page Go-Live Brief. You demo it live to be certified.

## One-time setup (about 10 minutes)

1. Click the [one-click template link](https://github.com/DJN-KRS-2709/fde-foundation-template/generate) (it opens GitHub's Use this template page). Name the new repository `fde-foundation`, set it to **Private**, and click **Create repository**.
2. Clone it and run the app:
   ```bash
   git clone https://github.com/<your-username>/fde-foundation.git
   cd fde-foundation
   npm install && npm run dev
   ```
   Open the address it prints, usually http://localhost:5173. You should see ClaimPilot Triage with 24 claims in the queue. You need Node.js 20.19 or newer.
3. Open the folder in your coding agent. Any one of these works:
   - **Cursor:** File, then Open Folder, then open the agent chat.
   - **Claude Code:** run `claude` in the folder.
   - **Codex:** run `codex` in the folder.

## Run a lab

Say **Let's start Lab 1** (or 2, 3, 4). The agent reads the lab file, proposes a short plan, and waits. Say **Go**. When it is done, say **Self-check**. Then you do the human checkpoint, and the agent commits on a branch.

| Lab | What you build |
|---|---|
| 1 | The pilot autopsy and the build spec, `specs/triage-spec.md` |
| 2 | ClaimPilot Triage v1: the decision engine, the triage queue and the Claim Inspector |
| 3 | `npm run eval` on your engine, the fixes, and v2 |
| 4 | The Shadow mode and go-live tab, the kill switch, a one-page Go-Live Brief you can print, and an optional live URL |

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Runs the app on localhost |
| `npm run build` | Builds the app into `dist/` |
| `npm run eval` | Scores your engine on Kestrel's 24-case golden set and writes `public/eval-report.json` |
| `npm run eval:holdout` | Runs the six held-out cases. Never tune on these |

## Repo map

| Path | What it is |
|---|---|
| `AGENTS.md` | Instructions your agent follows. `CLAUDE.md` points Claude Code at the same file |
| `labs/` | One file per lab, with both prompts and the checkpoint |
| `kestrel/` | The case: the pilot files, discovery notes, the SOP, the compliance rules and the go-live rule |
| `data/` | The 24 claims, 80 shadow-mode claims with the handler's decision, ops figures |
| `evals/` | The golden set and the held-out set |
| `specs/` | Your build spec |
| `src/` | The app. The engine is `src/engine/decide.js`. Building blocks are in `src/ui/kit.jsx` |
| `docs/ui-guide.md` | How the app should look |
| `outputs/` | Your notes per lab |

## Ship it (optional)

The app needs no database and no keys, so it deploys to Vercel with no settings: go to vercel.com/new, choose Import next to your repo, and click Deploy. Lab 4 has the steps.

## If something goes wrong

- `npm install` fails: check `node --version` is 20.19 or newer.
- The agent does not read the lab file: say "Read AGENTS.md and labs/lab-1-diagnose-and-scope.md, then start Lab 1".
- A tool asks to run a command: read it, and allow it if it only reads files, runs npm scripts, or writes inside `src/`, `specs/` or `outputs/`.
- Anything else: tell your instructor in the session.
