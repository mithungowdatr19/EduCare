from flask import Blueprint, render_template, session, redirect, url_for, request, jsonify
from database.db import get_connection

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
        return jsonify({"success": False, "message": "Please log in again."}), 401

    data = request.get_json(silent=True) or {}

    category = str(data.get("category", "")).lower()
    if category not in ALLOWED_CATEGORIES:
        return jsonify({"success": False, "message": "Invalid quiz category."}), 400

    try:
        score = int(data.get("score"))
        total = int(data.get("total"))
    except (TypeError, ValueError):
        return jsonify({"success": False, "message": "Invalid quiz score."}), 400

    if total != 10 or score < 0 or score > total:
        return jsonify({"success": False, "message": "Invalid quiz result."}), 400

    student_id = session["student_id"]
    category_name = ALLOWED_CATEGORIES[category]

    connection = get_connection()

    try:
        activity = connection.execute(
            "SELECT id FROM activities WHERE title = ? AND category = ? LIMIT 1",
            (f"{category_name} Quiz", category)
        ).fetchone()

        if activity:
            activity_id = activity["id"]
        else:
            cursor = connection.execute(
                "INSERT INTO activities (title, category, description) VALUES (?, ?, ?)",
                (
                    f"{category_name} Quiz",
                    category,
                    f"Ten-question {category_name.lower()} practice quiz"
                )
            )
            activity_id = cursor.lastrowid

        connection.execute(
            """
            INSERT INTO quiz_results
            (student_id, activity_id, score, total_questions)
            VALUES (?, ?, ?, ?)
            """,
            (student_id, activity_id, score, total)
        )

        existing = connection.execute(
            """
            SELECT id FROM progress
            WHERE student_id = ? AND category = ?
            ORDER BY id DESC LIMIT 1
            """,
            (student_id, category)
        ).fetchone()

        if existing:
            connection.execute(
                """
                UPDATE progress
                SET completed_count = completed_count + 1,
                    correct_count = correct_count + ?,
                    updated_at = CURRENT_TIMESTAMP
                WHERE id = ?
                """,
                (score, existing["id"])
            )
        else:
            connection.execute(
                """
                INSERT INTO progress
                (student_id, category, completed_count, correct_count)
                VALUES (?, ?, 1, ?)
                """,
                (student_id, category, score)
            )

        connection.commit()

        return jsonify({
            "success": True,
            "message": "Your quiz result has been saved!"
        })

    except Exception:
        connection.rollback()
        return jsonify({
            "success": False,
            "message": "Unable to save your result. Please try again."
        }), 500

    finally:
        connection.close()
