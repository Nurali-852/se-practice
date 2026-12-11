# AGENTS.md

Instructions for coding agents working in this repository.

## Purpose

Small command line expense tracker. It saves expenses (name, amount, category) to `expenses.json`, shows the total and prints a report as text, csv or json. It is a study project, there is no production system.

## Architecture

- `expenses.py` is the only source file:
  - `load()` / `save()` read and write `expenses.json`
  - `parse_amount()` turns the amount string into a number
  - `add()`, `total()`, `over_limit()` are the business logic
  - `report()` builds the text / csv / json report
  - `main()` reads `sys.argv` and calls the functions above
- `tests/test_expenses.py` holds the unittest tests.
- `README.md` is the user documentation.

## Setup

- Python 3.8 or newer. No third-party packages, so there is nothing to install.
- Run from the `project/` folder.

## Safe commands

These commands exist and are safe to run:

```
python -m unittest discover tests -v
python expenses.py report text
python expenses.py total
```

`python expenses.py add <name> <amount> <category>` writes `expenses.json`. Run it only in a temporary folder, never commit the generated file.

There is no linter and no build step yet. Do not invent commands that are not listed here.

## Coding conventions

- Plain Python, standard library only.
- Short, simple names, keep functions small.
- One function does one thing; do not mix input parsing with business logic in new code.
- Do not use `eval`, `exec` or similar on user input.
- Keep changes minimal: fix what was asked, do not rewrite unrelated code.

## Test expectations

- `python -m unittest discover tests -v` must pass before a change is done.
- A bug fix comes with a test that fails before the fix and passes after it. Name it with the risk ID, for example `test_R1_...`.
- Do not delete or weaken an existing test to make it pass.

## Forbidden actions

- Never commit secrets: no keys, passwords, tokens or `.env` files, and no real personal data.
- Never deploy to production or publish a release.
- Never run destructive commands (`rm -rf`, `git reset --hard`, `git push --force`, deleting files outside `project/`).
- Never change dependencies without human review: do not add, remove or upgrade packages unasked.
- Human approval is required before anything is merged.