import unittest
import numpy as np
from hair_baseline import hair_mask, mask_iou


class MaskMetricTests(unittest.TestCase):
    def test_multiclass_skin_and_clothes_are_not_hair(self):
        categories = np.arange(6, dtype=np.uint8).reshape(2, 3, 1)
        np.testing.assert_array_equal(hair_mask(categories, (2, 3), 6), [[False, True, False], [False, False, False]])

    def test_binary_model_rejects_other_class_ids(self):
        with self.assertRaises(ValueError):
            hair_mask(np.array([[0, 2]], dtype=np.uint8), (1, 2), 2)

    def test_wrong_output_dimensions_are_rejected(self):
        with self.assertRaises(ValueError):
            hair_mask(np.zeros((2, 3), dtype=np.uint8), (3, 2), 2)

    def test_partial_overlap(self):
        self.assertAlmostEqual(mask_iou(np.array([True, True, False]), np.array([False, True, True])), 1 / 3)

    def test_empty_is_not_perfect_accuracy(self):
        self.assertIsNone(mask_iou(np.zeros((2, 2), bool), np.zeros((2, 2), bool)))

    def test_dimension_mismatch_is_rejected(self):
        with self.assertRaises(ValueError):
            mask_iou(np.zeros((2, 2), bool), np.zeros((3, 3), bool))


if __name__ == "__main__":
    unittest.main()
