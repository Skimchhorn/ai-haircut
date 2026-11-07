"""Fixed Figaro1k test benchmark; see docs/experiments/m1-figaro-protocol.md."""
import argparse
import hashlib
import io
import json
from pathlib import Path
import platform
import re
import zipfile

import mediapipe as mp
import numpy as np
from PIL import Image, __version__ as pillow_version

from hair_baseline import ROOT, MODELS, hair_mask, mask_iou

ARCHIVE_SHA256 = "be855b022948c21ea001892a91a7ec069a952875617c7d3102a2eb9484bb2227"
REAR_IDS = {935, 960, 974, 975}


def summarize(rows):
    values = [r["hair_iou"] for r in rows if r["hair_iou"] is not None]
    return {"images": len(rows), "defined_iou": len(values),
            "mean_iou": float(np.mean(values)) if values else None,
            "median_iou": float(np.median(values)) if values else None}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--run", required=True)
    args = parser.parse_args()
    if not re.fullmatch(r"[A-Za-z0-9_-]+", args.run):
        parser.error("Run name must contain only letters, digits, underscore and hyphen")
    archive = ROOT / "data/private/m1/figaro/Figaro1k.zip"
    if hashlib.sha256(archive.read_bytes()).hexdigest() != ARCHIVE_SHA256:
        parser.error("Archive does not match the fixed protocol")
    output = ROOT / "artifacts/private/m1" / args.run
    output.mkdir(parents=True, exist_ok=False)
    report = {"archive_sha256": ARCHIVE_SHA256, "mediapipe": mp.__version__,
              "python": platform.python_version(), "numpy": np.__version__, "pillow": pillow_version,
              "script_sha256": hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
              "mask_code_sha256": hashlib.sha256(Path(__file__).with_name('hair_baseline.py').read_bytes()).hexdigest(),
              "scope": "Published test split; no training; subject independence and pretraining overlap unknown",
              "guidance_enabled": False, "models": {}}
    with zipfile.ZipFile(archive) as data:
        names = sorted(n for n in data.namelist() if re.fullmatch(r"Figaro1k/Original/Testing/Frame\d{5}-org.jpg", n))
        if len(names) != 210:
            raise ValueError("Expected exactly 210 official test images")
        for name, (filename, checksum, classes) in MODELS.items():
            model = (ROOT / "data/private/m1/models" / filename).read_bytes()
            if hashlib.sha256(model).hexdigest() != checksum:
                raise ValueError("Model hash mismatch: " + name)
            masks = output / name
            masks.mkdir()
            rows = []
            options = mp.tasks.vision.ImageSegmenterOptions(
                base_options=mp.tasks.BaseOptions(model_asset_buffer=model),
                output_category_mask=True, output_confidence_masks=False)
            with mp.tasks.vision.ImageSegmenter.create_from_options(options) as segmenter:
                for path in names:
                    frame_id = int(re.search(r"Frame(\d+)", path)[1])
                    with Image.open(io.BytesIO(data.read(path))) as im:
                        pixels = np.asarray(im.convert("RGB"))
                    gt_path = path.replace("/Original/", "/GT/").replace("-org.jpg", "-gt.pbm")
                    with Image.open(io.BytesIO(data.read(gt_path))) as gt:
                        labels = np.asarray(gt.convert("L"))
                    if not np.isin(labels, [0, 255]).all():
                        raise ValueError("Unexpected reference mask values: " + gt_path)
                    result = segmenter.segment(mp.Image(image_format=mp.ImageFormat.SRGB, data=pixels))
                    predicted = hair_mask(result.category_mask.numpy_view(), pixels.shape[:2], classes)
                    iou = mask_iou(predicted, labels == 255)
                    Image.fromarray(predicted.astype(np.uint8) * 255).save(masks / f"Frame{frame_id:05}.png")
                    rows.append({"frame": f"Frame{frame_id:05}", "short_hair": frame_id >= 901,
                                 "rear_subset": frame_id in REAR_IDS, "hair_iou": iou})
            report["models"][name] = {"sha256": checksum, "all_test": summarize(rows),
                "short_hair": summarize([r for r in rows if r["short_hair"]]),
                "rear_subset": summarize([r for r in rows if r["rear_subset"]]),
                "worst_five": sorted((r for r in rows if r["hair_iou"] is not None), key=lambda r: r["hair_iou"])[:5],
                "images": rows}
            (output / "results.json").write_text(json.dumps(report, indent=2) + "\n")
            print(name, json.dumps({k: v for k, v in report["models"][name].items() if k in ["all_test", "short_hair", "rear_subset"]}), flush=True)


if __name__ == "__main__":
    main()
