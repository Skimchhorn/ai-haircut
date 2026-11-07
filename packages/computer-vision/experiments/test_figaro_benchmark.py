import unittest
from figaro_benchmark import summarize


class SummaryTests(unittest.TestCase):
    def test_undefined_masks_are_reported_but_not_perfect_scores(self):
        result = summarize([{"hair_iou": None}, {"hair_iou": 0.0}, {"hair_iou": 1.0}])
        self.assertEqual(result, {"images": 3, "defined_iou": 2, "mean_iou": 0.5, "median_iou": 0.5})

    def test_no_defined_scores_remain_undefined(self):
        self.assertIsNone(summarize([{"hair_iou": None}])["mean_iou"])
        self.assertIsNone(summarize([])["median_iou"])


if __name__ == "__main__":
    unittest.main()
