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
I used a separate new chat with Claude Sonnet 5.5, date: 2026-12-06. No folder was connected, so the assistant had no way to change files. I uploaded expenses.py, tests/test_expenses.py and AGENTS.md. Afterwards I ran `git status` in the repository and it said `nothing to commit, working tree clean`.

What you sent, exactly:

```text
You are reviewing a small Python project: a command line expense tracker (expenses.py, tests/test_expenses.py, AGENTS.md pasted below).

This is a READ-ONLY review. Do not modify, rewrite or create any files, and do not propose that you have already applied anything. Do not invent test results, command output or line numbers: you have not run the code, so say so, and only cite lines that really exist in the text I pasted.

Task: propose risks in this repository. Give at least 6 candidate findings spread across at least 3 of these categories: correctness, maintainability, security, dependency, agent operations (anything about how a coding agent could misuse or misread this repo, for example AGENTS.md).

For each finding give: a short title, the category, the file and line you are pointing at, why it is a risk (cause, event, consequence), and how I could check it myself (a command or a step). Mark how sure you are. Do not tell me which ones are confirmed, I will verify them.
```

The answer, pasted unedited:

```text
I haven't run any of this code or any commands, so everything below is read from the pasted text. I counted line numbers myself from that text, so they may be off by one or two. For the test file and AGENTS.md I cite function or section names instead. Confidence is my estimate that the issue is real as described, not a result I verified.

1. eval on user-supplied amount
Category: security
Where: expenses.py, parse_amount, line ~22 (return eval(s)), reached from add (~26) and main (~76)
Why: The cause is that the CLI argument sys.argv[3] goes straight into eval. Any expression is executed when someone passes it as the amount, for example a call to __import__. The consequence is arbitrary code execution as the user running the tool. This also contradicts the "Do not use eval" rule in AGENTS.md (Coding conventions).
Check: grep -n eval expenses.py. Then, in a temporary folder only, run python /path/to/expenses.py add t "1+1" food and see whether it stores 2. That shows the string is evaluated, not parsed.
Confidence: high
2. Amount can be a non-number, which breaks totals
Category: correctness
Where: expenses.py, parse_amount (~22), total (~34)
Why: eval can return a string, list, negative or odd float. A stored string amount makes t += e["amount"] raise TypeError, and since the bad value is saved to the JSON file, every later total and report command fails. Floats for money also accumulate rounding error such as 0.1 + 0.2.
Check: In a temp folder, add an amount of "'abc'", then run total. Separately, add 0.1 and 0.2 and print the total.
Confidence: high for the string case, medium for the rounding impact
3. Fragile storage: unclosed files, no error handling, non-atomic save
Category: correctness / maintainability
Where: expenses.py, load (~10–12), save (~16–17), main (~73)
Why: Files are opened without with or close(). save truncates the file on open and then writes. If the process dies in between, the data is lost. A corrupt or empty expenses.json makes load raise JSONDecodeError, and main has no handler for it. The consequence is lost or unreadable expense history.
Check: In a temp folder, create an empty expenses.json and run python expenses.py total. You can also review save for the open-then-write order.
Confidence: medium-high
4. No CLI argument validation, and errors still exit 0
Category: correctness
Where: expenses.py, main (~74, 76, 83), report (~67–68)
Why: sys.argv[1], [2], [3], [4] are indexed directly, so missing arguments raise a bare IndexError. An unknown format or command only prints a message ("unknown format", "unknown command") and exits with status 0. A script or agent calling the tool would read that as success.
Check: Run python expenses.py with no arguments, then python expenses.py report xml; echo $? (or echo %ERRORLEVEL% on Windows).
Confidence: high
5. CSV and text output is built by string concatenation without escaping
Category: correctness / security (low)
Where: expenses.py, fmt_csv (~53), fmt_text (~45)
Why: A name containing a comma, quote or newline breaks the CSV columns. A name starting with = or + could be interpreted as a formula if the CSV is opened in a spreadsheet. The consequence is corrupted reports and possible formula injection. The standard csv module would avoid this, and it is within the stdlib-only rule.
Check: In a temp folder, add a name like a,b, run report csv, and count the columns on that row.
Confidence: high for the comma case, medium for the formula-injection impact
6. Test coverage misses the risky functions
Category: maintainability
Where: test_expenses.py (tests: test_total_all, test_total_cat, test_text_report, test_csv_report, test_json_report)
Why: There are no tests for parse_amount, add, over_limit (including the exact > LIMIT boundary at ~39), load/save, main, or the unknown-format branch. Findings 1–4 therefore sit in untested code. Refactoring there, which AGENTS.md invites, has no safety net, and passing tests would give false confidence.
Check: List the functions in expenses.py and compare them with the test names. If coverage is installed locally, run coverage run -m unittest discover tests and coverage report. That is an extra tool, so the check is optional.
Confidence: high
7. AGENTS.md conflicts with the code and has gaps
Category: agent operations
Where: AGENTS.md, sections "Safe commands", "Coding conventions", "Test expectations"
Why:
"Safe commands" treats add as OK in a temp folder. But add runs through eval (finding 1), so a temp folder does not contain the risk.
The eval ban is worded around "new code", so an agent told to "keep changes minimal" may leave the existing eval untouched.
Test names must carry a risk ID such as test_R1_..., but no risk list or ID scheme is in the pasted files, so an agent will invent IDs.
The "never run destructive commands" bullet bans deleting files "outside project/", which leaves deletion inside project/ unspecified.
Check: Read those sections against expenses.py, and grep -rn "R1" . to see whether a risk register exists anywhere.
Confidence: medium-high
8. Referenced files and ignore rules may not exist
Category: agent operations / maintainability
Where: AGENTS.md (Architecture lists README.md; Safe commands says never commit the generated expenses.json); expenses.py DATA (line 5)
Why: README.md was not among the files you pasted, so an agent may rely on a document that is missing or out of date. DATA is a path relative to the current directory, so results depend on where the command is run: from another folder, an empty list is silently used and a new expenses.json is created there. If no .gitignore covers expenses.json, an agent or person can commit real expense data, which AGENTS.md forbids under "no real personal data".
Check: ls README.md .gitignore, git check-ignore -v expenses.json, then run total from two different folders and compare.
Confidence: medium (depends on files I can't see)
9. Stated Python floor is unverified and no dependency manifest exists
Category: dependency
Where: AGENTS.md "Setup" (Python 3.8 or newer, no third-party packages)
Why: Python 3.8 is past end of life, and nothing in the pasted files pins or tests that version, such as a manifest or CI. If someone later adds a feature that needs a newer version, nothing flags it. With no manifest, "do not change dependencies" is also hard for an agent to apply. The code itself only imports json, sys and os, so the actual dependency exposure today is low.
Check: Run the test suite under the oldest and newest Python you have (python3.8 -m unittest discover tests -v if available). Look for requirements.txt, pyproject.toml or CI config in the repo.
Confidence: low-medium
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | amount goes into eval, so the text from the command line is run as python | security | opened expenses.py line 22, ran `add t "1+1" food` then `total` in a temp folder | confirmed | line 22 is `return eval(s)`. `total` printed `2`, so "1+1" was evaluated, not parsed. I did not try anything harmful |
| 2 | a non-number amount is saved and then breaks every command | correctness | ran `add bad "'abc'" food`, then `total` | confirmed | both runs ended with `TypeError: unsupported operand type(s) for +=: 'int' and 'str'` (expenses.py line 34). The error came after `save()` (line 77), so the bad amount stayed in expenses.json. The float rounding part of the AI answer I did not check |
| 3 | no check of the arguments, and an unknown format returns exit code 0 | correctness | ran `python expenses.py` and `python expenses.py report xml`, then `$LASTEXITCODE` | confirmed | no arguments gives `IndexError` at line 74. `report xml` printed `unknown format` and `$LASTEXITCODE` was `0` |
| 4 | csv report is built with plain string joins, a comma in the name breaks the columns | correctness | ran `add "a,b" 1 food` and `report csv` in a temp folder | confirmed | the header has 3 columns, the row printed as `a,b,1,food` which is 4 fields (fmt_csv, expenses.py line 53). The formula-injection part I did not check |
| 5 | tests do not cover parse_amount, add, over_limit, load/save, main | maintainability | opened tests/test_expenses.py and compared the test names with the functions in expenses.py | confirmed | there are 5 tests: total (2), and the text, csv and json reports. Nothing calls parse_amount, add, over_limit, load, save or main, so findings 1, 2 and 3 are in code with no test |
| 6 | AGENTS.md says the eval ban is only for new code | agent operations | opened AGENTS.md lines 43-45 | unsupported | line 44 says "Do not use eval, exec or similar on user input" with no "new code". "In new code" is only in line 43 and is about mixing input parsing with logic |
| 7 | expenses.json is not ignored by git, and the data file depends on the folder where the command is run | agent operations | ran `git check-ignore -v sis-05/project/expenses.json` and `report csv` in a second temp folder | confirmed | check-ignore printed nothing for expenses.json (only __pycache__ is ignored, .gitignore line 5). In sis05b the report had only the new row, so `DATA = "expenses.json"` (line 5) is relative to the current folder. README.md does exist |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | security | amount goes into `eval` -> a user or agent passes an expression instead of a number -> it runs as python code with my rights | `project/expenses.py` | §5.2 #1: line 22 `return eval(s)`, `total` printed 2 for "1+1" | confirmed | 2 | 3 | 6 | replace `eval` with `float()` in `parse_amount` and reject bad input | me | test `test_R1_...` passes the string `1+1` and must fail (ValueError); run unittest |
| R2 | correctness | a non-number amount passes `parse_amount` -> it is saved to expenses.json -> every later `total` and `report` fails with TypeError | `project/expenses.py` | §5.2 #2: `TypeError` at line 34, error came after `save()` at line 77 | confirmed | 2 | 2 | 4 | fixed together with R1 (`float()` raises before anything is saved) | me | after the R1 fix, `add bad "'abc'" food` must fail and expenses.json must stay unchanged |
| R3 | correctness | `main` does not check the arguments and unknown input returns exit code 0 -> a script or agent sees success when it failed or crashes with IndexError | `project/expenses.py` | §5.2 #3: `IndexError` at line 74, `report xml` printed `unknown format` and `$LASTEXITCODE` was 0 | confirmed | 3 | 2 | 6 | check the number of arguments, print usage to stderr and exit with code 2 for bad command or format | me | test `test_R3_...` calls `main` with bad arguments and expects `SystemExit` with code 2 |
| R4 | correctness | csv is built with string joins -> a comma in the name adds a column -> the report is read wrong | `project/expenses.py` | §5.2 #4: `a,b,1,food` is 4 fields under a 3 column header | confirmed | 2 | 2 | 4 | build the csv with the standard `csv` module | me | test with the name `a,b` and parse the row back with `csv.reader` |
| R5 | maintainability | missing: tests for parse_amount, add, over_limit and main -> a change in these functions is not noticed -> bugs like R1-R3 stay | missing: tests for parse_amount, add, over_limit, load/save, main | §5.2 #5: 5 tests, none of them calls these functions | confirmed | 2 | 2 | 4 | add tests together with each mitigation (R1, R3) | me | list of tests vs functions after Task 7 |
| R6 | agent operations | `expenses.json` is not in .gitignore and is created in the current folder -> an agent or I run `add` in `project/` and commit real expense data | missing: a .gitignore rule for expenses.json | §5.2 #7: `git check-ignore -v` printed nothing for expenses.json | confirmed | 2 | 2 | 4 | add `expenses.json` to .gitignore | me | `git check-ignore -v sis-05/project/expenses.json` must print the rule |
| R7 | correctness | `save()` opens the file for writing before `json.dump` and never closes it -> a crash in between leaves an empty or half written file -> the history is lost | `project/expenses.py` | not reproduced, I only read lines 15-17 (open without `with`, then dump) | plausible | 1 | 3 | 3 | use `with` and write to a temp file, then replace | me | would need a test that fails during writing, not done |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R1** — score 6 (L2 x I3). `eval` on the amount runs any python expression, I saw `1+1` evaluated (`total` printed 2). It is the highest impact (I3): code runs with my rights.
2. **R3** — score 6 (L3 x I2). Wrong or missing arguments are the most likely mistake: `python expenses.py` gives `IndexError` and `report xml` exits with code 0, so a script cannot tell failure from success. R2 is fixed by the same change as R1, so I take R3 as the second mitigation.

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | `python -m unittest discover tests -v` runs 5 tests, all ok (§2.3, §4.4) |
| 1b | Lint or type check | no | `python -m pyflakes expenses.py` -> `No module named pyflakes`; no lint or type config file in `project/` (§2.2) |
| 1c | Build or run from a clean copy | yes | there is no build step; the program ran from empty temp folders (`python $p add t "1+1" food`, `total`, `report csv`) with only expenses.py needed |
| 1d | Pinned dependencies | yes | no third-party dependencies, only `json`, `sys`, `os` (expenses.py lines 1-3), so there is nothing to pin |
| 2a | README accurate | yes | the commands in `project/README.md` were run: `python -m unittest discover tests`, `python expenses.py report text` (`TOTAL: 0`), `add` and `total` add lunch 12.5 food then total printed 12.5 |
| 2b | Reproducible setup | yes | README and AGENTS.md say: Python only, nothing to install, run from `project/` |
| 2c | `AGENTS.md` with safe commands and forbidden actions | yes | `project/AGENTS.md`: `## Safe commands` (3 commands that exist) and `## Forbidden actions` (4 actions) |
| 3a | CI | no | no `.github/workflows` or other CI config in `project/` or in the repo for this project |
| 3b | Logging an agent can read | no | no logging; errors are bare tracebacks, and an unknown command or format only prints a message and exits with code 0 (R3) |
| 3c | Security safeguards | no | no secret scanning, no dependency audit, no input validation; `eval` on user input (R1) |
| 3d | Review gate before merge | yes | `AGENTS.md` last bullet of `## Forbidden actions`: "Human approval is required before anything is merged" |

### 7.2 The level and the missing evidence

**Level:** 0

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. -->
- 1b: a linter or type check configured in `project/` (for example a `pyflakes` or `ruff` config plus a command in AGENTS.md that runs it). With that, Level 1 and Level 2 would be reached.
- For Level 3 after that: 3a (CI that runs the tests on every push), 3b (logging or clear errors with a non-zero exit code, see R3) and 3c (input validation and a secret or dependency check, see R1).

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:** I replaced `eval(s)` in `parse_amount` (expenses.py) with `float(s)` and a check that the number is finite (`math.isfinite`), so a bad amount raises `ValueError` before anything is saved. This also stops R2 (a non-number saved in expenses.json).
I rejected `ast.literal_eval`, because it still accepts strings, tuples and lists, so R2 would stay. The old feature of typing `2*5` as an amount is gone on purpose, that is the trade-off.

The test that fails before the fix (or why a test is not feasible):

```text
test_R1_code_string_rejected (test_expenses.TestExpenses) ... FAIL
test_R1_eval_not_run (test_expenses.TestExpenses) ... FAIL
test_R2_bad_amount_not_added (test_expenses.TestExpenses) ... FAIL
test_amount_number_ok (test_expenses.TestExpenses) ... ok
test_csv_report (test_expenses.TestExpenses) ... ok
test_json_report (test_expenses.TestExpenses) ... ok
test_text_report (test_expenses.TestExpenses) ... ok
test_total_all (test_expenses.TestExpenses) ... ok
test_total_cat (test_expenses.TestExpenses) ... ok

======================================================================
FAIL: test_R1_code_string_rejected (test_expenses.TestExpenses)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "C:\Users\nural\Desktop\se-practice\sis-05\project\tests\test_expenses.py", line 39, in test_R1_code_string_rejected
    with self.assertRaises(ValueError):
AssertionError: ValueError not raised

======================================================================
FAIL: test_R1_eval_not_run (test_expenses.TestExpenses)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "C:\Users\nural\Desktop\se-practice\sis-05\project\tests\test_expenses.py", line 35, in test_R1_eval_not_run
    with self.assertRaises(ValueError):
AssertionError: ValueError not raised

======================================================================
FAIL: test_R2_bad_amount_not_added (test_expenses.TestExpenses)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "C:\Users\nural\Desktop\se-practice\sis-05\project\tests\test_expenses.py", line 44, in test_R2_bad_amount_not_added
    with self.assertRaises(ValueError):
AssertionError: ValueError not raised

----------------------------------------------------------------------
Ran 9 tests in 0.001s

FAILED (failures=3)
```

The diff (`git diff`):

```text
warning: in the working copy of 'sis-05/project/expenses.py', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'sis-05/project/tests/test_expenses.py', LF will be replaced by CRLF the next time Git touches it
diff --git a/sis-05/project/expenses.py b/sis-05/project/expenses.py
index fb765f9..2b87771 100644
--- a/sis-05/project/expenses.py
+++ b/sis-05/project/expenses.py
@@ -1,3 +1,4 @@
+import math
 import json
 import sys
 import os
@@ -18,8 +19,10 @@ def save(data):
 
 
 def parse_amount(s):
-    # allows things like 2*5 or 12.5
-    return eval(s)
+    x = float(s)
+    if not math.isfinite(x):
+        raise ValueError("amount must be a finite number")
+    return x
 
 
 def add(data, name, amount, cat):
diff --git a/sis-05/project/tests/test_expenses.py b/sis-05/project/tests/test_expenses.py
index 94a63c8..673d19c 100644
--- a/sis-05/project/tests/test_expenses.py
+++ b/sis-05/project/tests/test_expenses.py
@@ -31,6 +31,23 @@ class TestExpenses(unittest.TestCase):
         out = json.loads(expenses.report(d, "json"))
         self.assertEqual(out, {"items": d, "total": 10})
 
+    def test_R1_eval_not_run(self):
+        with self.assertRaises(ValueError):
+            expenses.parse_amount("1+1")
+
+    def test_R1_code_string_rejected(self):
+        with self.assertRaises(ValueError):
+            expenses.parse_amount("__import__('os').getcwd()")
+
+    def test_R2_bad_amount_not_added(self):
+        d = []
+        with self.assertRaises(ValueError):
+            expenses.add(d, "bad", "'abc'", "food")
+        self.assertEqual(d, [])
+
+    def test_amount_number_ok(self):
+        self.assertEqual(expenses.parse_amount("12.5"), 12.5)
+
 
 if __name__ == "__main__":
     unittest.main()
```

### 8.2 The second mitigation

**Risk:** R3

**What I changed, and what I rejected from the assistant's proposal:** `main` now checks the number of arguments and the report format before it loads any data. A wrong command, missing arguments or an unknown format print a usage line to stderr and exit with code 2. Normal commands work as before.
Rejected: `argparse` (more code and a new structure for only three commands, I kept a small manual check). Not fixed: a bad amount still ends with a `ValueError` traceback (exit code 1), and negative amounts are still accepted.

The test that fails before the fix (or why a test is not feasible):

```text
test_R3_add_missing_args_exit_2 (test_expenses.TestCLI) ... FAIL
test_R3_no_args_exit_2 (test_expenses.TestCLI) ... FAIL
test_R3_unknown_format_exit_2 (test_expenses.TestCLI) ... FAIL
test_report_text_still_works (test_expenses.TestCLI) ... ok
test_R1_code_string_rejected (test_expenses.TestExpenses) ... ok
test_R1_eval_not_run (test_expenses.TestExpenses) ... ok
test_R2_bad_amount_not_added (test_expenses.TestExpenses) ... ok
test_amount_number_ok (test_expenses.TestExpenses) ... ok
test_csv_report (test_expenses.TestExpenses) ... ok
test_json_report (test_expenses.TestExpenses) ... ok
test_text_report (test_expenses.TestExpenses) ... ok
test_total_all (test_expenses.TestExpenses) ... ok
test_total_cat (test_expenses.TestExpenses) ... ok

======================================================================
FAIL: test_R3_add_missing_args_exit_2 (test_expenses.TestCLI)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "C:\Users\nural\Desktop\se-practice\sis-05\project\tests\test_expenses.py", line 69, in test_R3_add_missing_args_exit_2
    self.assertEqual(self.run_cli("add", "x").returncode, 2)
AssertionError: 1 != 2

======================================================================
FAIL: test_R3_no_args_exit_2 (test_expenses.TestCLI)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "C:\Users\nural\Desktop\se-practice\sis-05\project\tests\test_expenses.py", line 63, in test_R3_no_args_exit_2
    self.assertEqual(self.run_cli().returncode, 2)
AssertionError: 1 != 2

======================================================================
FAIL: test_R3_unknown_format_exit_2 (test_expenses.TestCLI)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "C:\Users\nural\Desktop\se-practice\sis-05\project\tests\test_expenses.py", line 66, in test_R3_unknown_format_exit_2
    self.assertEqual(self.run_cli("report", "xml").returncode, 2)
AssertionError: 0 != 2

----------------------------------------------------------------------
Ran 13 tests in 0.337s

FAILED (failures=3)
```

The diff (`git diff`):

```text
warning: in the working copy of 'sis-05/project/expenses.py', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'sis-05/project/tests/test_expenses.py', LF will be replaced by CRLF the next time Git touches it
diff --git a/sis-05/project/expenses.py b/sis-05/project/expenses.py
index 2b87771..fa2fbf0 100644
--- a/sis-05/project/expenses.py
+++ b/sis-05/project/expenses.py
@@ -72,20 +72,37 @@ def report(data, fmt):
     return f(data)
 
 
-def main():
+USAGE = "usage: expenses.py add <name> <amount> <cat> | total | report <text|csv|json>"
+
+
+def fail(msg):
+    print(msg, file=sys.stderr)
+    sys.exit(2)
+
+
+def main(args=None):
+    if args is None:
+        args = sys.argv[1:]
+    cmd = args[0] if args else ""
+    if cmd == "add" and len(args) == 4:
+        pass
+    elif cmd == "total" and len(args) == 1:
+        pass
+    elif cmd == "report" and len(args) == 2:
+        if args[1] not in FORMATS:
+            fail("unknown format: " + args[1])
+    else:
+        fail(USAGE)
     data = load() if os.path.exists(DATA) else []
-    cmd = sys.argv[1]
     if cmd == "add":
-        data = add(data, sys.argv[2], sys.argv[3], sys.argv[4])
+        data = add(data, args[1], args[2], args[3])
         save(data)
         if over_limit(data):
             print("over limit!")
     elif cmd == "total":
         print(total(data))
-    elif cmd == "report":
-        print(report(data, sys.argv[2]))
     else:
-        print("unknown command")
+        print(report(data, args[1]))
 
 
 if __name__ == "__main__":
diff --git a/sis-05/project/tests/test_expenses.py b/sis-05/project/tests/test_expenses.py
index 673d19c..60091da 100644
--- a/sis-05/project/tests/test_expenses.py
+++ b/sis-05/project/tests/test_expenses.py
@@ -2,6 +2,8 @@ import json
 import unittest
 import sys
 import os
+import subprocess
+import tempfile
 
 sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
 import expenses
@@ -48,6 +50,28 @@ class TestExpenses(unittest.TestCase):
     def test_amount_number_ok(self):
         self.assertEqual(expenses.parse_amount("12.5"), 12.5)
 
+SCRIPT = os.path.join(os.path.dirname(__file__), "..", "expenses.py")
+
+
+class TestCLI(unittest.TestCase):
+    def run_cli(self, *a):
+        with tempfile.TemporaryDirectory() as d:
+            return subprocess.run([sys.executable, SCRIPT, *a], cwd=d,
+                                  capture_output=True, text=True)
+
+    def test_R3_no_args_exit_2(self):
+        self.assertEqual(self.run_cli().returncode, 2)
+
+    def test_R3_unknown_format_exit_2(self):
+        self.assertEqual(self.run_cli("report", "xml").returncode, 2)
+
+    def test_R3_add_missing_args_exit_2(self):
+        self.assertEqual(self.run_cli("add", "x").returncode, 2)
+
+    def test_report_text_still_works(self):
+        r = self.run_cli("report", "text")
+        self.assertEqual(r.returncode, 0)
+        self.assertEqual(r.stdout.strip(), "TOTAL: 0")
 
 if __name__ == "__main__":
     unittest.main()
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
test_R3_add_missing_args_exit_2 (test_expenses.TestCLI) ... ok
test_R3_no_args_exit_2 (test_expenses.TestCLI) ... ok
test_R3_unknown_format_exit_2 (test_expenses.TestCLI) ... ok
test_report_text_still_works (test_expenses.TestCLI) ... ok
test_R1_code_string_rejected (test_expenses.TestExpenses) ... ok
test_R1_eval_not_run (test_expenses.TestExpenses) ... ok
test_R2_bad_amount_not_added (test_expenses.TestExpenses) ... ok
test_amount_number_ok (test_expenses.TestExpenses) ... ok
test_csv_report (test_expenses.TestExpenses) ... ok
test_json_report (test_expenses.TestExpenses) ... ok
test_text_report (test_expenses.TestExpenses) ... ok
test_total_all (test_expenses.TestExpenses) ... ok
test_total_cat (test_expenses.TestExpenses) ... ok

----------------------------------------------------------------------
Ran 13 tests in 0.331s

OK
```

Tests and checks I did not run, and why:

<!-- Write below this line. "None" only if it is true. -->
Not run: tests under Python 3.8 (I only have Python 3.10 installed), a linter or type check (none is configured), CI (there is none), a test for R7 (a crash while saving), float rounding of money, csv formula injection from the AI review, and a test for `add`, `over_limit` and `load`/`save` themselves.

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 2 | 3 | 6 | 1 | 3 | 3 | `eval` removed from expenses.py; test_R1_eval_not_run and test_R1_code_string_rejected pass after the fix |
| R3 | 3 | 2 | 6 | 1 | 2 | 2 | test_R3_no_args_exit_2, test_R3_unknown_format_exit_2, test_R3_add_missing_args_exit_2 pass |
| R2 | 2 | 2 | 4 | 1 | 2 | 2 | fixed by the R1 change; test_R2_bad_amount_not_added passes |

**Remaining limitations and trade-offs:**

<!-- Write below this line -->
- The `2*5` amounts do not work any more (on purpose).
- A bad amount still ends with a `ValueError` traceback and exit code 1, there is no friendly message. A comma amount like `12,5` is also rejected this way.
- Negative amounts are still accepted.
- R4 (csv commas), R5 (add, over_limit, load/save have no tests), R6 (expenses.json not in .gitignore) and R7 (save is not safe if it crashes) are not fixed. R4, R5 and R6 score 4, R7 scores 3 and is only plausible.

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | Add a new `md` (markdown table) report format: one new function `fmt_md` and one line in `FORMATS` in expenses.py, plus a test |
| Isolation (branch or worktree) | its own branch `agent/md-format` made from sis-05, or a separate git worktree; never main |
| Allowed files | `project/expenses.py`, `project/tests/test_expenses.py` and one line in `project/README.md`. Nothing else |
| Commands | only `python -m unittest discover tests -v` and `python expenses.py report text` / `total`; `add` only in a temp folder |
| Time limit | 20 minutes; stop after 2 failed test runs and report |
| Prohibited operations | no `eval`/`exec`, no new dependencies, no secrets, no network, no push to main or force push, no deleting files, no `expenses.json` inside `project/` |
| Required artifacts | a change summary, the `git diff`, the full test log (13+ tests, all ok), and a note which risks (R1-R7) the change touches |
| Human approval, failure and rollback | I read the diff and the test log and approve the PR myself before any merge. If tests fail or the time is over, the agent stops and reports; I delete the branch. After a bad merge: `git revert` of the merge commit |

### 9.2 Release decision

**Decision:** CONDITIONAL

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->

All 13 tests pass and both top risks are fixed: R1 (eval) went from 6 to 3 and R3 (arguments and exit codes) from 6 to 2, each with a test that failed first. No confirmed risk scores 6 or more now, so GO would be allowed by the rule. But the readiness level is 0, because there is no linter (row 1b), and there is no CI. R4 (csv commas), R5 (missing tests for add and load/save) and R6 (expenses.json is not ignored) are still open with score 4. I release it only with controls: I add a linter and expenses.json to .gitignore first, and nobody runs the tool on real data until R4 is fixed.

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

I used Claude Sonnet 5.5 in the chat interface. It received AGENTS.md, expenses.py and test_expenses.py, but no README and no diff. The review was read-only: it did not run the code, and I ran everything myself.

The most useful suggestion was R1: parse_amount passes sys.argv[3] to eval, which allows arbitrary code execution. The assistant also noticed that a non-number amount gets saved to expenses.json and then breaks every later total and report (R2). Its R3 finding was also right: missing arguments raise IndexError, and an unknown command exits with code 0. The weaker parts were the speculative ones. "README.md may not exist" and the Python 3.8 end-of-life point were guesses about files it could not see, and its line numbers were approximate. It also missed the duplicate import, which I found myself.

I checked R1, R3 and R4 in temporary folders and wrote a failing test first for each fix. The tests changed my decisions. For R1 I rejected the assistant's ast.literal_eval idea because it still accepts strings and lists, so R2 would stay. I used float(s) with math.isfinite instead and accepted losing 2*5 as input. For R3 I rejected argparse and kept a small manual check. The suite grew from 3 tests to 13, and all 13 pass now. R1 dropped from 6 to 3 and R3 from 6 to 2.

AGENTS.md helped: the safe-commands list, the "test first" rule and the risk-ID naming kept the work small. It lacks a risk register, and its eval ban covers only "new code". Next I want a linter, CI, a .gitignore entry for expenses.json, and tests for add and load/save.
---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Claude, 2026-12-06 |
| Exact model | Claude Sonnet 5.5 |
| Prompt (summary) | Read-only risk review of expenses.py, tests/test_expenses.py and AGENTS.md: at least 6 findings in 3+ categories, no changes to files, no invented results |
| Output I used | 9 candidate findings. I used 7 of them in 5.2 (eval, bad amount, arguments and exit code, csv comma, missing tests, AGENTS.md wording, .gitignore and data file) |
| Problems I found in it | The claim that the eval ban in AGENTS.md is only for "new code" was unsupported (line 44 has no such limit). It said README.md may be missing, but it exists. Float rounding and csv formula injection I did not check. Some line numbers were approximate |
| Changes I made | Dropped 2 findings (save safety and Python 3.8) from 5.2 and kept the save one as plausible R7. I renumbered the rest |
| How I verified it | Ran the commands in temp folders, opened the files, `git check-ignore`, `git status`; labels are in 5.2 |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Claude, 2026-12-06 |
| Exact model | Claude Sonnet 5.5 |
| Prompt (summary) | Ready to use tests and code fixes according to given plan of improvement.|
| Output I used | I reviewed and used exact code blocks |
| Problems I found in it | Minor error like double times import|
| Changes I made | Just didn't include import second time in code|
| How I verified it |By test checkers before and after code fix |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | Claude, 2026-12-06 |
| Exact model | Claude Sonnet 5.5 |
| Prompt (summary) | Write AGENTS.md with the seven topics and four forbidden actions; weigh Strategy for report() |
| Output I used | The text of AGENTS.md and the for/against list for the pattern. I chose "applied" myself |
| Problems I found in it | Only commands that exist are listed, so there is no lint command (there is no linter). The pattern gain is small with only three formats |
| Changes I made | Pasted AGENTS.md as given; moved the `FORMATS` refactoring into two commits (tests first, then the change) |
| How I verified it | The safe commands were run; 5 tests passed before and after the refactoring |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
|none |none |
