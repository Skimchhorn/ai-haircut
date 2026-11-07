"""Offline M1 mask experiment. Outputs are private; no haircut advice is produced."""
import argparse
import hashlib
import json
from pathlib import Path
import platform
import re
import time

import mediapipe as mp
import numpy as np
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[3]
MODELS = {
    "hair": ("hair_segmenter.tflite", "2628cf3ce5f695f604cbea2841e00befcaa3624bf80caf3664bef2656d59bf84", 2),
    "multiclass": ("selfie_multiclass_256x256.tflite", "c6748b1253a99067ef71f7e26ca71096cd449baefa8f101900ea23016507e0e0", 6),
}


def mask_iou(predicted, reference):
    if predicted.shape != reference.shape:
        raise ValueError("Reference mask must match the oriented input dimensions")
    union = np.count_nonzero(predicted | reference)
    return float(np.count_nonzero(predicted & reference) / union) if union else None


def hair_mask(categories, image_shape, class_count):
    if categories.shape == (*image_shape, 1):
        categories = categories[:, :, 0]
    if categories.shape != image_shape or not np.isin(categories, range(class_count)).all():
        raise ValueError("Unexpected output shape or category IDs for the selected model")
    return categories == 1


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    inputs = parser.add_mutually_exclusive_group(required=True)
    inputs.add_argument("--image", type=Path)
    inputs.add_argument("--smoke", action="store_true", help="Blank synthetic input; no accuracy evidence")
    parser.add_argument("--reference", type=Path, help="Binary hair mask: 0 background, 255 hair")
    parser.add_argument("--run", required=True, help="New private output folder name")
    parser.add_argument("--model", choices=MODELS, default="hair")
    args = parser.parse_args()
    if not re.fullmatch(r"[A-Za-z0-9_-]+", args.run):
        parser.error("Run name may contain only letters, digits, underscore and hyphen")
    if args.smoke and args.reference:
        parser.error("Synthetic smoke inputs cannot have reference annotations")
    model_file, checksum, class_count = MODELS[args.model]
    model_bytes = (ROOT / "data/private/m1/models" / model_file).read_bytes()
    if hashlib.sha256(model_bytes).hexdigest() != checksum:
        parser.error("Model checksum differs from the reviewed artifact")
    if args.smoke:
        source = Image.new("RGB", (512, 512), (128, 128, 128))
    else:
        with Image.open(args.image) as raw:
            source = ImageOps.exif_transpose(raw).convert("RGB")
    pixels = np.asarray(source)
    reference = None
    if args.reference:
        with Image.open(args.reference) as raw:
            reference_pixels = np.asarray(raw.convert("L"))
        if not np.isin(reference_pixels, [0, 255]).all():
            parser.error("Reference must contain only 0 and 255; do not resize or threshold labels silently")
        reference = reference_pixels == 255
        mask_iou(np.zeros(pixels.shape[:2], dtype=bool), reference)
    output = ROOT / "artifacts/private/m1" / args.run
    output.mkdir(parents=True, exist_ok=False)
    options = mp.tasks.vision.ImageSegmenterOptions(
        base_options=mp.tasks.BaseOptions(model_asset_buffer=model_bytes),
        running_mode=mp.tasks.vision.RunningMode.IMAGE,
        output_category_mask=True,
        output_confidence_masks=False,
    )
    with mp.tasks.vision.ImageSegmenter.create_from_options(options) as segmenter:
        image = mp.Image(image_format=mp.ImageFormat.SRGB, data=pixels)
        start = time.perf_counter()
        result = segmenter.segment(image)
        elapsed_ms = (time.perf_counter() - start) * 1000
        categories = result.category_mask.numpy_view().copy()
    hair = hair_mask(categories, pixels.shape[:2], class_count)
    overlay = pixels.copy()
    overlay[hair] = (pixels[hair] * 0.6 + np.array([0, 180, 255]) * 0.4).astype(np.uint8)
    Image.fromarray(hair.astype(np.uint8) * 255).save(output / "mask.png")
    Image.fromarray(overlay).save(output / "overlay.png")
    report = {
        "experiment": "M1 hair mask only", "input_mode": "synthetic-blank" if args.smoke else "local-file-unverified",
        "model": args.model,
        "guidance_enabled": False, "style": None, "view": "unverified",
        "mediapipe": mp.__version__, "python": platform.python_version(),
        "platform": platform.platform(),
        "model_sha256": hashlib.sha256(model_bytes).hexdigest(),
        "input_pixels_sha256": hashlib.sha256(pixels.tobytes()).hexdigest(),
        "width": source.width, "height": source.height,
        "hair_fraction": float(hair.mean()), "hair_iou": None if reference is None else mask_iou(hair, reference),
        "reference_sha256": None if args.reference is None else hashlib.sha256(args.reference.read_bytes()).hexdigest(),
        "single_call_ms_including_first_inference": elapsed_ms,
        "timing_scope": "One CPU segment call; excludes model loading, decoding and file output; not a benchmark",
        "limitation": "No barber labels, fade-quality judgment, direction advice, or M1 pass is inferred from this output",
    }
    (output / "report.json").write_text(json.dumps(report, indent=2) + "\n")
    print(output / "report.json")


if __name__ == "__main__":
    main()
