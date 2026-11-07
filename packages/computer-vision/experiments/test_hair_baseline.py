import unittest
import numpy as np
from hair_baseline import mask_iou


class MaskMetricTests(unittest.TestCase):
    def test_partial_overlap(self):
        self.assertAlmostEqual(mask_iou(np.array([True, True, False]), np.array([False, True, True])), 1 / 3)

    def test_empty_is_not_perfect_accuracy(self):
        self.assertIsNone(mask_iou(np.zeros((2, 2), bool), np.zeros((2, 2), bool)))

    def test_dimension_mismatch_is_rejected(self):
        with self.assertRaises(ValueError):
            mask_iou(np.zeros((2, 2), bool), np.zeros((3, 3), bool))


if __name__ == "__main__":
    unittest.main()
