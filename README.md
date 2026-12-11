# FDE Foundation: starter repo

One private repo for all four Foundation labs and the Final Project. You set it up once, open it in your coding agent, and run every lab directly against the files in it. Nothing to copy into a chat.

## One-time setup (about 5 minutes)

1. Click the [one-click link](https://github.com/DJN-KRS-2709/fde-foundation-template/generate) (it opens GitHub's Use this template page). Name the new repository `fde-foundation`, set it to **Private**, and click **Create repository**.
2. Clone your new repo:
   ```bash
   git clone https://github.com/<your-username>/fde-foundation.git
   cd fde-foundation
   ```
3. Open the folder in your coding agent. Any one of these works:
   - **Cursor:** File, then Open Folder, then open the agent chat.
   - **Claude Code:** run `claude` in the folder.
   - **Codex:** run `codex` in the folder.

## Run a lab

Say **Let's start Lab 1** (or 2, 3, 4). The agent reads `labs/lab-N-*.md` and its kit files, proposes a short plan, and waits. Say **Go**. When the first answer is saved, say **Self-check**. Then you do the human checkpoint, and the agent commits your outputs on a branch.

Prefer to paste the prompt yourself? Each lab file and each Lab Guide has the same copyable prompt, and it points at repo paths. Paste it into the agent and it saves to the same files.

## Repo map

| Path | What it is |
|---|---|
| `AGENTS.md` | Instructions your agent follows. `CLAUDE.md` points Claude Code at the same file. |
| `labs/lab-1-pilot-autopsy.md` | Lab 1, Module 1: find why ClaimPilot stalled |
| `labs/lab-2-pick-the-problem.md` | Lab 2, Module 2: four ideas, one pod |
| `labs/lab-3-evals.md` | Lab 3, Module 3: score the first run against the golden set |
| `labs/lab-4-shadow-readout.md` | Lab 4, Module 4: go or no-go and the six-line readout |
| `labs/final-project.md` | Your Deployment Brief |
| `lab-kit/` | The Kestrel Mutual files each lab reads. Read only, do not edit. |
| `outputs/` | Everything the agent writes for you: `01-pilot-autopsy/`, `02-pick-the-problem/`, `03-evals/`, `04-readout/` |

The labs are cumulative: Lab 4 pulls your outputs 01 to 03 into `outputs/04-readout/readout.html`, the presentation you deliver live to be certified. Later tracks add their own lab folders to this same repo and use the same flow.

## Branch and commit flow

- One branch per lab: `lab-1-yourname`, `lab-2-yourname`, and so on. The agent creates it when you say Go.
- The agent commits only that lab's folder in `outputs/`, with the message `Lab N: <title>`.
- Push only to your own private repo, and only when you choose to: `git push -u origin lab-1-yourname`.
- Each lab branch starts from the one before it, so your earlier outputs travel with you. After Lab 1, just stay where you are and say **Let's start Lab 2**.

## If something goes wrong

- The agent does not read the lab file: say "Read labs/lab-1-pilot-autopsy.md and AGENTS.md, then start Lab 1".
- A tool asks to run a command: read it, and allow it if it only reads files or writes inside `outputs/`.
- Anything else: tell your instructor in the session.
