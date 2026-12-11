import math
import json
import sys
import os

DATA = "expenses.json"
LIMIT = 500


def load():
    f = open(DATA)
    data = json.load(f)
    return data


def save(data):
    f = open(DATA, "w")
    json.dump(data, f)


def parse_amount(s):
    x = float(s)
    if not math.isfinite(x):
        raise ValueError("amount must be a finite number")
    return x


def add(data, name, amount, cat):
    data.append({"name": name, "amount": parse_amount(amount), "cat": cat})
    return data


def total(data, cat=None):
    t = 0
    for e in data:
        if cat is None or e["cat"] == cat:
            t += e["amount"]
    return t


def over_limit(data):
    return total(data) > LIMIT


def fmt_text(data):
    out = ""
    for e in data:
        out += e["name"] + ": " + str(e["amount"]) + " (" + e["cat"] + ")\n"
    out += "TOTAL: " + str(total(data))
    return out


def fmt_csv(data):
    out = "name,amount,cat\n"
    for e in data:
        out += e["name"] + "," + str(e["amount"]) + "," + e["cat"] + "\n"
    out += "TOTAL," + str(total(data)) + ","
    return out


def fmt_json(data):
    return json.dumps({"items": data, "total": total(data)})


FORMATS = {"text": fmt_text, "csv": fmt_csv, "json": fmt_json}


def report(data, fmt):
    f = FORMATS.get(fmt)
    if f is None:
        return "unknown format"
    return f(data)


USAGE = "usage: expenses.py add <name> <amount> <cat> | total | report <text|csv|json>"


def fail(msg):
    print(msg, file=sys.stderr)
    sys.exit(2)


def main(args=None):
    if args is None:
        args = sys.argv[1:]
    cmd = args[0] if args else ""
    if cmd == "add" and len(args) == 4:
        pass
    elif cmd == "total" and len(args) == 1:
        pass
    elif cmd == "report" and len(args) == 2:
        if args[1] not in FORMATS:
            fail("unknown format: " + args[1])
    else:
        fail(USAGE)
    data = load() if os.path.exists(DATA) else []
    if cmd == "add":
        data = add(data, args[1], args[2], args[3])
        save(data)
        if over_limit(data):
            print("over limit!")
    elif cmd == "total":
        print(total(data))
    else:
        print(report(data, args[1]))


if __name__ == "__main__":
    main()
