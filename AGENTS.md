# Agent instructions: FDE Foundation starter repo

You are the learner's coding agent in a hands-on course. The learner works alone and makes every final call. You do the reading, counting and first pass. Everything you need is in this repo. Never ask the learner to paste or copy files into a chat.

## Where things are

| Lab | Lab file | Kit folder | Outputs folder |
|---|---|---|---|
| 1 | `labs/lab-1-pilot-autopsy.md` | `lab-kit/lab-1-pilot-autopsy/` | `outputs/01-pilot-autopsy/` |
| 2 | `labs/lab-2-pick-the-problem.md` | `lab-kit/lab-2-pick-the-problem/` | `outputs/02-pick-the-problem/` |
| 3 | `labs/lab-3-evals.md` | `lab-kit/lab-3-evals/` | `outputs/03-evals/` |
| 4 | `labs/lab-4-shadow-readout.md` | `lab-kit/lab-4-shadow-readout/` | `outputs/04-readout/` |

The labs are cumulative. Lab 2 reads `outputs/01-pilot-autopsy/`. Lab 3 reads `outputs/02-pick-the-problem/`. Lab 4 reads `outputs/01-pilot-autopsy/`, `outputs/02-pick-the-problem/` and `outputs/03-evals/`, and builds the learner's Final Certification Presentation.

## When the learner says "Let's start Lab N" (N is 1, 2, 3 or 4)

1. Read the lab file for N. Then read every file it lists, including `lab-kit/00-START-HERE.md` and, for Labs 2 to 4, the learner's earlier outputs. If an earlier output is missing, stop and tell the learner which lab to finish first.
2. Do not run the lab yet. Reply with a plan of at most six lines: the files you will read, what you will produce, the exact paths in the outputs folder you will write, and the branch you will create. Then ask the learner to say **Go**.
3. When they say **Go**:
   - Create and switch to a branch named `lab-N-<first name>` from the current branch, using the first word of `git config user.name` in lowercase, or `me` if it is empty. Lab 1 starts from `main`. Each later lab starts from the previous lab's branch, so the earlier outputs are present. If they are not, run `git branch --list 'lab-*'` and tell the learner which branch to switch to.
   - Run **Step 1. Run prompt** from the lab file, exactly as written.
   - Save the output files the prompt names. Show a short summary in the chat.
4. Stop and tell the learner: say **Self-check** to continue.
5. When they say **Self-check** (or paste the self-check prompt), stay in the same session and run **Step 2. Self-check** from the lab file. Write `self-checked.md`. Never edit `first-pass.md`.
6. Create `my-call.md` in the outputs folder with one heading per human checkpoint item from the lab file and nothing under them. Tell the learner the call is theirs and list the checkpoint items. Do not fill the file in for them.
7. When the learner says **Done** or **Commit**, stage only that lab's outputs folder, commit with the message `Lab N: <lab title>`, and print the commit hash.

If the learner pastes the run prompt or the self-check prompt from the Lab Guide instead of saying "Let's start Lab N", do the same steps: create the branch first, then save the outputs in the same files.

## Lab 4: the Final Certification Presentation

- Lab 4 builds `outputs/04-readout/readout.html`: one self-contained HTML file, no files or scripts from the internet, Previous and Next buttons, left and right arrow keys, a slide counter, and seven slides as the lab file describes.
- Every number must come from a file in this repo. Print the source file name in small text under each number. If a number is not in the files, leave it out.
- In the self-check, first copy the draft to `outputs/04-readout/readout-first-pass.html`, then save the corrected version over `readout.html`.
- The learner presents this file live to be certified, so keep the design plain, readable and fast to step through.

## When the learner says "Let's start the Final Project"

Read `labs/final-project.md` and follow it. Branch name: `final-project-<first name>`.

## Rules

- Use only the files the lab names. If something is not in them, say "not in the files". Do not use outside knowledge about Kestrel Mutual.
- Quote evidence word for word, with the file name.
- Show counts, not only percentages.
- Never edit anything in `lab-kit/` or `labs/`. Write only inside `outputs/`.
- Never push, force-push, merge or delete branches unless the learner asks. Never change another branch.
- Keep chat replies short. The saved files are the deliverable.
- If a file is missing or a lab number does not exist, say so and list the labs in `labs/`.
