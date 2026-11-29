from flask import Blueprint, render_template, session, request, jsonify

from models.quiz import save_quiz_result

quiz_bp = Blueprint("quiz", __name__)


ALLOWED_CATEGORIES = {
    "alphabets": "Alphabets",
    "numbers": "Numbers",
    "colors": "Colors",
    "shapes": "Shapes",
    "mathematics": "Mathematics"
}


@quiz_bp.route("/quiz")
def quiz_learning():
    return render_template(
        "learning/quiz.html",
        student_name=session.get("student_name", "Guest")
    )


@quiz_bp.route("/quiz/submit", methods=["POST"])
def submit_quiz():

    if "student_id" not in session:
        return jsonify({
            "success": False,
            "message": "Please log in again."
        }), 401

    data = request.get_json(silent=True) or {}

    category = str(data.get("category", "")).lower()

    if category not in ALLOWED_CATEGORIES:
        return jsonify({
            "success": False,
            "message": "Invalid quiz category."
        }), 400

    try:
        score = int(data.get("score"))
        total = int(data.get("total"))

    except (TypeError, ValueError):
        return jsonify({
            "success": False,
            "message": "Invalid quiz score."
        }), 400

    if total != 10 or score < 0 or score > total:
        return jsonify({
            "success": False,
            "message": "Invalid quiz result."
        }), 400

    student_id = session["student_id"]
    category_name = ALLOWED_CATEGORIES[category]

    try:
        save_quiz_result(
            uid=student_id,
            category=category,
            title=f"{category_name} Quiz",
            score=score,
            total=total
        )

        return jsonify({
            "success": True,
            "message": "Your quiz result has been saved!"
        })

    except Exception:
        return jsonify({
            "success": False,
            "message": "Unable to save your result. Please try again."
        }), 500
