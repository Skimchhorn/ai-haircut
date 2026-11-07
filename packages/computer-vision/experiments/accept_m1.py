"""Check a completed real-model run: python accept_m1.py --run RUN_NAME."""
import argparse
import hashlib
import io
import json
import math
from pathlib import Path
import re
import unittest
import zipfile

import numpy as np
from PIL import Image
from hair_baseline import ROOT, MODELS, mask_iou
from figaro_benchmark import ARCHIVE_SHA256, REAR_IDS, summarize


class M1Acceptance(unittest.TestCase):
    def test_complete_reproducible_mask_benchmark(self):
        report = json.loads((run_dir / 'results.json').read_text())
        baseline = json.loads((ROOT / 'docs/experiments/m1-figaro-results.json').read_text())
        self.assertIs(report['guidance_enabled'], False)
        self.assertEqual(set(report['models']), set(MODELS))
        archive = ROOT / 'data/private/m1/figaro/Figaro1k.zip'
        self.assertEqual(hashlib.sha256(archive.read_bytes()).hexdigest(), ARCHIVE_SHA256)
        self.assertEqual(report['archive_sha256'], ARCHIVE_SHA256)
        for field, filename in [('script_sha256', 'figaro_benchmark.py'),
                                ('mask_code_sha256', 'hair_baseline.py')]:
            self.assertEqual(report[field], hashlib.sha256(
                Path(__file__).with_name(filename).read_bytes()).hexdigest())
        with zipfile.ZipFile(archive) as data:
            originals = {re.search(r'Frame\d{5}', n)[0]: n for n in data.namelist()
                         if re.fullmatch(r'Figaro1k/Original/Testing/Frame\d{5}-org.jpg', n)}
            self.assertEqual(len(originals), 210)
            for model, (_, checksum, _) in MODELS.items():
                result = report['models'][model]
                self.assertEqual(result['sha256'], checksum)
                rows = result['images']
                self.assertEqual(len(rows), 210)
                self.assertEqual({r['frame'] for r in rows}, set(originals))
                previous = {r['frame']: r for r in baseline['models'][model]['images']}
                for row in rows:
                    frame = row['frame']
                    with self.subTest(model=model, frame=frame):
                        with Image.open(run_dir / model / (frame + '.png')) as im:
                            mask = np.asarray(im.convert('L'))
                        self.assertTrue(np.isin(mask, [0, 255]).all())
                        source = originals[frame]
                        with Image.open(io.BytesIO(data.read(source))) as im:
                            self.assertEqual(mask.shape, (im.height, im.width))
                        reference = source.replace('/Original/', '/GT/').replace('-org.jpg', '-gt.pbm')
                        with Image.open(io.BytesIO(data.read(reference))) as im:
                            truth = np.asarray(im.convert('L')) == 255
                        score = mask_iou(mask == 255, truth)
                        self.assertIsNotNone(score)
                        self.assertTrue(math.isfinite(row['hair_iou']))
                        self.assertAlmostEqual(score, row['hair_iou'], places=12)
                        self.assertAlmostEqual(score, previous[frame]['hair_iou'], delta=1e-6)
                        self.assertEqual(row['short_hair'], int(frame[5:]) >= 901)
                        self.assertEqual(row['rear_subset'], int(frame[5:]) in REAR_IDS)
                for key, subset in [('all_test', rows), ('short_hair', [r for r in rows if r['short_hair']]),
                                    ('rear_subset', [r for r in rows if r['rear_subset']])]:
                    self.assertEqual(result[key], summarize(subset))
                self.assertEqual(result['short_hair']['images'], 30)
                self.assertEqual(result['rear_subset']['images'], 4)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--run', required=True)
    args = parser.parse_args()
    if not re.fullmatch(r'[A-Za-z0-9_-]+', args.run):
        parser.error('Invalid run name')
    run_dir = ROOT / 'artifacts/private/m1' / args.run
    unittest.main(argv=['accept_m1'], verbosity=2)
