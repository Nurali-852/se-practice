# SIS #05 — Report

**Name:** Nurali Myrzaly
**Group:** Monday 16:00
**Date:** 06.12.2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | Expense tracker: a command line program that saves expenses to a JSON file, shows the total and prints a report as text, csv or json |
| Language and stack | Python 3.10, standard library only (json, sys, os), tests with unittest |
| Where it comes from (my own / Smart Campus / other: say what) |my own|
| Baseline commit — the project brought in unchanged (§3 of the README) |03a8b86 |
| Assistant (tool) |Claude |
| Exact model (with its version, or `not displayed`) |Claude Sonnet 5.5 |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | my computer (Windows, PowerShell, Python 3.10) |

---

## 2. Task 1 — baseline and context

### 2.1 Repository map

Real paths in `project/`.

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | `project/expenses.py`: `main()` (line 61) reads `sys.argv` and runs the commands `add`, `total` and `report`; started with `python expenses.py <command>` |
| Modules | One module, `project/expenses.py`: `load`/`save` (JSON file `expenses.json`), `parse_amount` (turns the amount string into a number), `add`, `total` (all or by category), `over_limit` (limit 500), `report` (text / csv / json), `main` |
| Dependencies (and where they are declared) | None. Only the standard library; there is no requirements.txt or package file (`project/README.md` says "No third-party dependencies") |
| Tests | `project/tests/test_expenses.py`: 3 unittest tests (`test_total_all`, `test_total_cat`, `test_text_report`) |
| Build / run scripts | No build step and no scripts. Run: `python expenses.py ...`; tests: `python -m unittest discover tests` (from `project/README.md`) |

### 2.2 Commands

At least three. **Kind:** `test`, `lint`, `type`, `build` or `run`. **Exists:** `yes` / `no`.
**Result:** `pass`, `fail`, `missing` or `not run` (say why in the note).

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| `python -m unittest discover tests -v` | test | yes | pass | 3 tests ran, all ok |
| `python expenses.py report text` | run | yes | pass | prints `TOTAL: 0` because there is no expenses.json yet |
| `python -m pyflakes expenses.py` | lint | no | missing | `No module named pyflakes`, no linter is installed or configured |

### 2.3 Baseline output

The **real** output of the baseline test run (or of running the program, if there were no tests):

```text
PS C:\Users\nural\Desktop\se-practice\sis-05\project> python -m unittest discover tests -v
test_text_report (test_expenses.TestExpenses) ... ok
test_total_all (test_expenses.TestExpenses) ... ok
test_total_cat (test_expenses.TestExpenses) ... ok

----------------------------------------------------------------------
Ran 3 tests in 0.000s

OK
PS C:\Users\nural\Desktop\se-practice\sis-05\project> python expenses.py report text
TOTAL: 0
PS C:\Users\nural\Desktop\se-practice\sis-05\project> python -m pyflakes expenses.py
C:\Users\nural\AppData\Local\Programs\Python\Python310\python.exe: No module named pyflakes
```

### 2.4 Weaknesses and missing checks

At least three. **Evidence:** a file and line, or a command and its output. **Kind:** `fact` (you saw
it) or `assumption` (not yet shown).

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | `parse_amount` uses `eval()` on what the user types, so any python code in the amount gets executed | `expenses.py` line 22: `return eval(s)` | fact |
| 2 | `load()` and `save()` open the file and never close it (no `with`) | `expenses.py` lines 10 and 16: `f = open(DATA)` and `f = open(DATA, "w")` | fact |
| 3 | no linter at all, so nothing checks the code style or unused stuff | `python -m pyflakes expenses.py` -> `No module named pyflakes`, and no lint config in `project/` | fact |
| 4 | no checking of the input: negative amounts are accepted and `add` with missing arguments probably crashes | `expenses.py` lines 63 and 65 use `sys.argv[1]`, `sys.argv[2..4]` directly, nothing checks the amount. I did not run it with bad input yet | assumption |
| 5 | `report()` is one long `if/elif` chain, every new format means editing this function | `expenses.py` lines 43-58 | fact |

### 2.5 Acceptance criteria

Three to five things that must still be true after every change, and how you check each one.

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | `total()` adds up all expenses, and only one category when a category is given | tests `test_total_all` and `test_total_cat`: `python -m unittest discover tests -v` |
| AC2 | the text report keeps its format: one line per expense and `TOTAL: <sum>` at the end | test `test_text_report`, same command |
| AC3 | the program starts and prints a report without crashing | `python expenses.py report text` prints `TOTAL: 0` (when there is no expenses.json) |
| AC4 | a normal amount like `12.5` is still saved by `add` and shows in `total` | manual step in an empty temp folder: `python expenses.py add lunch 12.5 food` then `python expenses.py total` must print `12.5` |

---

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | `project/AGENTS.md` |
| Created or improved? | created (the project had no agent instructions before) |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | no, I pasted it |

### 3.2 What it covers

Where each topic is in the file (the heading, or the line).

| Topic | Where in the file |
| --- | --- |
| Purpose | `## Purpose` |
| Architecture | `## Architecture` |
| Setup | `## Setup` |
| Safe commands | `## Safe commands` (three commands that exist, `add` only in a temp folder) |
| Coding conventions | `## Coding conventions` |
| Test expectations | `## Test expectations` |
| Forbidden actions | `## Forbidden actions` (secrets, production deploy, destructive commands, dependency changes) |

---

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

<!-- One problem: the file and lines, and why it makes the code harder to change. Write below this line -->
In `expenses.py` lines 43-58 the function `report()` is one `if/elif` chain, one branch per format (text, csv, json). To add a new format (for example md) I have to edit this function, and every branch repeats the same `TOTAL` line with `total(data)`. Before the change only the text branch had a test, csv and json had none.

### 4.2 The pattern I evaluated

<!-- Strategy, Adapter, or another you can name; what it would change for this problem. Write below this line -->
Strategy, in a light form. Each format becomes its own function (`fmt_text`, `fmt_csv`, `fmt_json`) and `report()` takes the right one from a dict. It does not change what the program prints. It would make adding a format a new function plus one line in the dict, and each format can be tested alone. The cost is more lines and one more name to know (`FORMATS`). With only three formats the gain is small, but the problem is real.

### 4.3 My decision, before and after

**Decision:** applied

<!-- Why, and the structure before and after (functions, modules, or a diagram in a code block). Write below this line -->
I decided to apply it because the `if/elif` was the part of the code I would have to touch most for a new format, and the change is small. I first added tests for csv and json and checked that they pass on the old code, so I could prove the behaviour stays the same.

Before: `report(data, fmt)` with three branches inside.
After: `fmt_text(data)`, `fmt_csv(data)`, `fmt_json(data)`, the dict `FORMATS`, and `report(data, fmt)` that looks up the function (unknown format still returns "unknown format").

### 4.4 The acceptance criteria still hold

The real output of the same checks, run after the decision:

```text
test_csv_report (test_expenses.TestExpenses) ... ok
test_json_report (test_expenses.TestExpenses) ... ok
test_text_report (test_expenses.TestExpenses) ... ok
test_total_all (test_expenses.TestExpenses) ... ok
test_total_cat (test_expenses.TestExpenses) ... ok

----------------------------------------------------------------------
Ran 5 tests in 0.001s

OK

TOTAL: 0
```

---

## 5. Task 4 — read-only AI risk review

### 5.1 The review

How you made sure the assistant could not modify files, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | | | | | | | | | | | |
| R2 | | | | | | | | | | | |
| R3 | | | | | | | | | | | |
| R4 | | | | | | | | | | | |
| R5 | | | | | | | | | | | |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R?** —
2. **R?** —

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | | |
| 1b | Lint or type check | | |
| 1c | Build or run from a clean copy | | |
| 1d | Pinned dependencies | | |
| 2a | README accurate | | |
| 2b | Reproducible setup | | |
| 2c | `AGENTS.md` with safe commands and forbidden actions | | |
| 3a | CI | | |
| 3b | Logging an agent can read | | |
| 3c | Security safeguards | | |
| 3d | Review gate before merge | | |

### 7.2 The level and the missing evidence

**Level:** (0, 1, 2 or 3 — by the 80% rule)

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. -->
-

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.2 The second mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
(paste here)
```

Tests and checks I did not run, and why:

<!-- Write below this line. "None" only if it is true. -->

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |
| | | | | | | | |

**Remaining limitations and trade-offs:**

<!-- Write below this line -->

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | |
| Isolation (branch or worktree) | |
| Allowed files | |
| Commands | |
| Time limit | |
| Prohibited operations | |
| Required artifacts | |
| Human approval, failure and rollback | |

### 9.2 Release decision

**Decision:** GO / CONDITIONAL / NO-GO

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->

---

## 10. AI reflection

<!-- 200-300 words, in your own words, without the assistant. Answer all four:
     1. Which assistant and model did you use, and what context did it receive?
     2. One useful AI suggestion, and one inaccurate, weak or unverified one.
     3. What did you personally check, and how did the tests change your decisions?
     4. Did AGENTS.md improve the process? What should improve next?
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) got the README, AGENTS.md and the diff. Its R1,
     eval on the shares field, was right: test_R1 failed before the fix. Its claim that the tests
     were flaky was unsupported: ten runs, ten passes." -->

<!-- Write your reflection below this line -->

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
