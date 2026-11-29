from flask import Blueprint, render_template, session, request, jsonify

from models.quiz import save_quiz_result

kannada_quiz_bp = Blueprint("kannada_quiz", __name__)


CATEGORIES = {
    "alphabets": "ಕನ್ನಡ ಅಕ್ಷರಗಳ ರಸಪ್ರಶ್ನೆ",
    "numbers": "ಸಂಖ್ಯೆಗಳ ರಸಪ್ರಶ್ನೆ",
    "colors": "ಬಣ್ಣಗಳ ರಸಪ್ರಶ್ನೆ",
    "shapes": "ಆಕಾರಗಳ ರಸಪ್ರಶ್ನೆ",
    "mathematics": "ಸರಳ ಗಣಿತದ ರಸಪ್ರಶ್ನೆ"
}


@kannada_quiz_bp.route("/kannada/quiz")
def kannada_quiz_learning():
    return render_template(
        "learning/kannada_quiz.html",
        student_name=session.get("student_name", "Guest")
    )


@kannada_quiz_bp.route("/kannada-quiz/submit", methods=["POST"])
def submit_kannada_quiz():

    if "student_id" not in session:
        return jsonify({
            "success": False,
            "message": "ದಯವಿಟ್ಟು ಮತ್ತೆ ಲಾಗಿನ್ ಮಾಡಿ."
        }), 401

    data = request.get_json(silent=True) or {}
    category = str(data.get("category", "")).lower()

    if category not in CATEGORIES:
        return jsonify({
            "success": False,
            "message": "ತಪ್ಪಾದ ರಸಪ್ರಶ್ನೆ ವಿಭಾಗ."
        }), 400

    try:
        score = int(data.get("score"))
        total = int(data.get("total"))

    except (TypeError, ValueError):
        return jsonify({
            "success": False,
            "message": "ಅಂಕಗಳು ಸರಿಯಾಗಿಲ್ಲ."
        }), 400

    if total != 10 or score < 0 or score > total:
        return jsonify({
            "success": False,
            "message": "ರಸಪ್ರಶ್ನೆ ಫಲಿತಾಂಶ ಸರಿಯಾಗಿಲ್ಲ."
        }), 400

    student_id = session["student_id"]

    # Keep Kannada progress separate from English progress.
    progress_category = "kannada_quiz_" + category

    try:
        save_quiz_result(
            uid=student_id,
            category=progress_category,
            title=CATEGORIES[category],
            score=score,
            total=total
        )

        return jsonify({
            "success": True,
            "message": "ನಿಮ್ಮ ಫಲಿತಾಂಶ ಉಳಿಸಲಾಗಿದೆ!"
        })

    except Exception:
        return jsonify({
            "success": False,
            "message": "ಫಲಿತಾಂಶ ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ."
        }), 500
