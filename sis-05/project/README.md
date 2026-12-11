# Expense tracker

Small command line expense tracker. Saves expenses to `expenses.json`,
shows the total and prints a report as text, csv or json.

## Usage

```
python expenses.py add lunch 12.5 food
python expenses.py total
python expenses.py report text
```

## Tests

```
python -m unittest discover tests
```

No third-party dependencies, Python 3.8+.
