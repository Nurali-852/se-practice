import json
import unittest
import sys
import os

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


if __name__ == "__main__":
    unittest.main()
