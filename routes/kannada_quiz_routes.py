from flask import Blueprint, render_template, session, redirect, url_for, request, jsonify
from database.db import get_connection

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
        return jsonify({"success": False, "message": "ದಯವಿಟ್ಟು ಮತ್ತೆ ಲಾಗಿನ್ ಮಾಡಿ."}), 401

    data = request.get_json(silent=True) or {}
    category = str(data.get("category", "")).lower()

    if category not in CATEGORIES:
        return jsonify({"success": False, "message": "ತಪ್ಪಾದ ರಸಪ್ರಶ್ನೆ ವಿಭಾಗ."}), 400

    try:
        score = int(data.get("score"))
        total = int(data.get("total"))
    except (TypeError, ValueError):
        return jsonify({"success": False, "message": "ಅಂಕಗಳು ಸರಿಯಾಗಿಲ್ಲ."}), 400

    if total != 10 or score < 0 or score > total:
        return jsonify({"success": False, "message": "ರಸಪ್ರಶ್ನೆ ಫಲಿತಾಂಶ ಸರಿಯಾಗಿಲ್ಲ."}), 400

    db = get_connection()
    progress_category = "kannada_quiz_" + category

    try:
        activity = db.execute(
            "SELECT id FROM activities WHERE title = ? AND category = ? LIMIT 1",
            (CATEGORIES[category], progress_category)
        ).fetchone()

        if activity:
            activity_id = activity["id"]
        else:
            cursor = db.execute(
                """INSERT INTO activities (title, category, description)
                   VALUES (?, ?, ?)""",
                (
                    CATEGORIES[category],
                    progress_category,
                    "ಕನ್ನಡದಲ್ಲಿ ಹತ್ತು ಪ್ರಶ್ನೆಗಳ ಅಭ್ಯಾಸ ರಸಪ್ರಶ್ನೆ"
                )
            )
            activity_id = cursor.lastrowid

        db.execute(
            """INSERT INTO quiz_results
               (student_id, activity_id, score, total_questions)
               VALUES (?, ?, ?, ?)""",
            (session["student_id"], activity_id, score, total)
        )

        existing = db.execute(
            """SELECT id FROM progress
               WHERE student_id = ? AND category = ?
               ORDER BY id DESC LIMIT 1""",
            (session["student_id"], progress_category)
        ).fetchone()

        if existing:
            db.execute(
                """UPDATE progress
                   SET completed_count = completed_count + 1,
                       correct_count = correct_count + ?,
                       updated_at = CURRENT_TIMESTAMP
                   WHERE id = ?""",
                (score, existing["id"])
            )
        else:
            db.execute(
                """INSERT INTO progress
                   (student_id, category, completed_count, correct_count)
                   VALUES (?, ?, 1, ?)""",
                (session["student_id"], progress_category, score)
            )

        db.commit()
        return jsonify({"success": True, "message": "ನಿಮ್ಮ ಫಲಿತಾಂಶ ಉಳಿಸಲಾಗಿದೆ!"})

    except Exception:
        db.rollback()
        return jsonify({
            "success": False,
            "message": "ಫಲಿತಾಂಶ ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ."
        }), 500
    finally:
        db.close()
