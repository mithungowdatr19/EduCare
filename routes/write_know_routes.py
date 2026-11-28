import base64, re, subprocess, io
from PIL import Image, ImageOps
from flask import Blueprint, render_template, session, redirect, url_for, request, jsonify

write_know_bp = Blueprint("write_know", __name__)

@write_know_bp.route("/write-to-know")
def write_to_know():
    if "student_id" not in session:
        return redirect(url_for("auth.login"))

    return render_template(
        "learning/write_to_know.html",
        student_name=session["student_name"]
    )

@write_know_bp.route("/api/recognize-writing", methods=["POST"])
def recognize_writing():
    if "student_id" not in session:
        return jsonify({"error": "Please log in again."}), 401
    data = request.get_json(silent=True) or {}
    raw = data.get("image", "")
    match = re.fullmatch(r"data:image/(png|jpeg);base64,([A-Za-z0-9+/=]+)", raw)
    if not match:
        return jsonify({"error": "Invalid image format."}), 400
    try:
        image = base64.b64decode(match.group(2), validate=True)
        if not image or len(image) > 3 * 1024 * 1024:
            return jsonify({"error": "Image must be under 3 MB."}), 400

        mode = str(data.get("mode", "letters"))
        if mode not in {"letters", "numbers", "math", "animals", "birds", "fruits", "vegetables"}:
            return jsonify({"error": "Invalid learning mode."}), 400
        if mode == "letters":
            from models.letter_recognizer import recognize_letter
            return jsonify(recognize_letter(io.BytesIO(image)))
        with Image.open(io.BytesIO(image)) as source:
            rgba = source.convert("RGBA")
            white = Image.new("RGBA", rgba.size, (255, 255, 255, 255))
            white.alpha_composite(rgba)
            gray = ImageOps.grayscale(white)
            mask = gray.point(lambda px: 255 if px < 180 else 0)
            bounds = mask.getbbox()
            if not bounds:
                return jsonify({"text": "", "confidence": 0})
            crop = gray.crop(bounds)
            crop = crop.point(lambda px: 0 if px < 180 else 255)
            crop = ImageOps.expand(crop, border=35, fill=255)
            crop = crop.resize((crop.width * 3, crop.height * 3))
            output = io.BytesIO()
            crop.save(output, format="PNG")
            processed = output.getvalue()

        if mode == "letters":
            psm, whitelist = "10", "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
        elif mode == "numbers":
            psm, whitelist = "10", "0123456789"
        elif mode == "math":
            psm, whitelist = "7", "0123456789+-=."
        else:
            psm, whitelist = "8", "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

        result = subprocess.run(
            ["tesseract", "stdin", "stdout", "-l", "eng", "--psm", psm,
             "-c", "tessedit_char_whitelist=" + whitelist, "tsv"],
            input=processed, capture_output=True, timeout=12, check=True
        )
        rows = result.stdout.decode("utf-8", "replace").splitlines()
        words = [r.split("\t") for r in rows[1:] if len(r.split("\t")) == 12]
        valid = []
        for w in words:
            try:
                score = float(w[10])
                if w[11].strip() and score >= (5 if mode == "letters" else 40):
                    valid.append((w[11].strip(), score))
            except (ValueError, IndexError):
                continue
        text = " ".join(w[0] for w in valid)
        confidence = round(sum(w[1] for w in valid) / len(valid)) if valid else 0
        return jsonify({"text": text, "confidence": confidence})
    except (ValueError, subprocess.SubprocessError, OSError):
        return jsonify({"error": "Could not recognize this writing. Try again."}), 500
