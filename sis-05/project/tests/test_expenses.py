import json
import unittest
import sys
import os
import subprocess
import tempfile

sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
import expenses


class TestExpenses(unittest.TestCase):
    def test_total_all(self):
        d = [{"name": "a", "amount": 10, "cat": "food"},
             {"name": "b", "amount": 5, "cat": "bus"}]
        self.assertEqual(expenses.total(d), 15)

    def test_total_cat(self):
        d = [{"name": "a", "amount": 10, "cat": "food"},
             {"name": "b", "amount": 5, "cat": "bus"}]
        self.assertEqual(expenses.total(d, "food"), 10)

    def test_text_report(self):
        d = [{"name": "a", "amount": 10, "cat": "food"}]
        self.assertEqual(expenses.report(d, "text"), "a: 10 (food)\nTOTAL: 10")

    def test_csv_report(self):
        d = [{"name": "a", "amount": 10, "cat": "food"}]
        self.assertEqual(expenses.report(d, "csv"), "name,amount,cat\na,10,food\nTOTAL,10,")

    def test_json_report(self):
        d = [{"name": "a", "amount": 10, "cat": "food"}]
        out = json.loads(expenses.report(d, "json"))
        self.assertEqual(out, {"items": d, "total": 10})

    def test_R1_eval_not_run(self):
        with self.assertRaises(ValueError):
            expenses.parse_amount("1+1")

    def test_R1_code_string_rejected(self):
        with self.assertRaises(ValueError):
            expenses.parse_amount("__import__('os').getcwd()")

    def test_R2_bad_amount_not_added(self):
        d = []
        with self.assertRaises(ValueError):
            expenses.add(d, "bad", "'abc'", "food")
        self.assertEqual(d, [])

    def test_amount_number_ok(self):
        self.assertEqual(expenses.parse_amount("12.5"), 12.5)

SCRIPT = os.path.join(os.path.dirname(__file__), "..", "expenses.py")


class TestCLI(unittest.TestCase):
    def run_cli(self, *a):
        with tempfile.TemporaryDirectory() as d:
            return subprocess.run([sys.executable, SCRIPT, *a], cwd=d,
                                  capture_output=True, text=True)

    def test_R3_no_args_exit_2(self):
        self.assertEqual(self.run_cli().returncode, 2)

    def test_R3_unknown_format_exit_2(self):
        self.assertEqual(self.run_cli("report", "xml").returncode, 2)

    def test_R3_add_missing_args_exit_2(self):
        self.assertEqual(self.run_cli("add", "x").returncode, 2)

    def test_report_text_still_works(self):
        r = self.run_cli("report", "text")
        self.assertEqual(r.returncode, 0)
        self.assertEqual(r.stdout.strip(), "TOTAL: 0")

if __name__ == "__main__":
    unittest.main()
