from pathlib import Path
import numpy as np
import onnxruntime as ort
from PIL import Image, ImageOps

MODEL = Path(__file__).with_name("alphabet_model.onnx")
SESSION = ort.InferenceSession(str(MODEL), providers=["CPUExecutionProvider"])
CLASSES = list("ABCDEFGHIJKLMNOPQRSTUVWXYZ") + ["blank"]

def recognize_letter(image_bytes):
    with Image.open(image_bytes) as source:
        rgba = source.convert("RGBA")
        white = Image.new("RGBA", rgba.size, (255, 255, 255, 255))
        white.alpha_composite(rgba)
        gray = ImageOps.grayscale(white)
        mask = gray.point(lambda p: 255 if p < 180 else 0)
        bounds = mask.getbbox()
        if not bounds:
            return {"text": "", "confidence": 0, "uncertain": True}
        crop = gray.crop(bounds)
        crop.thumbnail((76, 76), Image.Resampling.LANCZOS)
        canvas = Image.new("L", (96, 96), 255)
        x = (96 - crop.width) // 2
        y = (96 - crop.height) // 2
        canvas.paste(crop, (x, y))
        array = np.asarray(canvas, dtype=np.float32)
        tensor = ((array / 255.0 - 0.5) / 0.5)[None, None, :, :]
    logits = SESSION.run(["logits"], {"input": tensor})[0][0]
    shifted = logits - np.max(logits)
    probabilities = np.exp(shifted) / np.sum(np.exp(shifted))
    order = np.argsort(probabilities)[::-1][:5]
    print("[LETTER MODEL TOP 5]", [(CLASSES[int(i)], round(float(probabilities[i])*100, 2)) for i in order], flush=True)
    index = int(order[0])
    confidence = float(probabilities[index])
    if index == 26 or confidence < 0.40:
        return {"text": "", "confidence": round(confidence * 100), "uncertain": True}
    return {
        "text": CLASSES[index],
        "confidence": round(confidence * 100),
        "uncertain": False
    }
