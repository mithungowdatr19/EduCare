from flask import Blueprint, render_template, session, redirect, url_for, request, jsonify
from database.db import get_connection

hindi_bp = Blueprint("hindi", __name__)



@hindi_bp.route("/student/hindi")
def hindi_hub():
    return render_template(
        "student/hindi_hub.html",
        student_name=session.get("student_name", "Guest")
    )

@hindi_bp.route("/hindi/varnamala")
def hindi_varnamala():
    return render_template(
        "learning/hindi_varnamala.html",
        student_name=session.get("student_name", "Guest")
    )
@hindi_bp.route("/hindi/numbers")
def hindi_numbers():
    return render_template(
        "learning/hindi_numbers.html",
        student_name=session.get("student_name", "Guest")
    )


@hindi_bp.route("/hindi/colors")
def hindi_colors():
    return render_template(
        "learning/hindi_colors.html",
        student_name=session.get("student_name", "Guest")
    )

@hindi_bp.route("/hindi/shapes")
def hindi_shapes():
    return render_template(
        "learning/hindi_shapes.html",
        student_name=session.get("student_name", "Guest")
    )


@hindi_bp.route("/hindi/mathematics")
def hindi_mathematics():
    return render_template(
        "learning/hindi_mathematics.html",
        student_name=session.get("student_name", "Guest")
    )


@hindi_bp.route("/hindi/write-to-know")
def hindi_write_to_know():
    return render_template(
        "learning/hindi_write_to_know.html",
        student_name=session.get("student_name", "Guest")
    )


@hindi_bp.route("/hindi/animals-birds")
def hindi_animals_birds():
    return render_template(
        "learning/hindi_animals_birds.html",
        student_name=session.get("student_name", "Guest")
    )


@hindi_bp.route("/hindi/fruits-vegetables")
def hindi_fruits_vegetables():
    return render_template(
        "learning/hindi_fruits.html",
        student_name=session.get("student_name", "Guest")
    )


HINDI_QUIZ_CATEGORIES = {
    "alphabets": ("hindi_alphabets", "वर्णमाला"),
    "numbers": ("hindi_numbers", "संख्याएँ"),
    "colors": ("hindi_colors", "रंग"),
    "shapes": ("hindi_shapes", "आकार"),
    "mathematics": ("hindi_mathematics", "गणित")
}


@hindi_bp.route("/hindi/quiz")
def hindi_quiz():
    return render_template(
        "learning/hindi_quiz.html",
        student_name=session.get("student_name", "Guest")
    )


@hindi_bp.route("/hindi/quiz/submit", methods=["POST"])
def submit_hindi_quiz():
    if "student_id" not in session:
        return jsonify({
            "success": False,
            "message": "कृपया दोबारा लॉगिन करें।"
        }), 401

    data = request.get_json(silent=True) or {}
    category = str(data.get("category", "")).lower()

    if category not in HINDI_QUIZ_CATEGORIES:
        return jsonify({
            "success": False,
            "message": "अमान्य क्विज़ श्रेणी।"
        }), 400

    try:
        score = int(data.get("score"))
        total = int(data.get("total"))
    except (TypeError, ValueError):
        return jsonify({
            "success": False,
            "message": "क्विज़ का स्कोर अमान्य है।"
        }), 400

    if total != 10 or score < 0 or score > total:
        return jsonify({
            "success": False,
            "message": "क्विज़ का परिणाम अमान्य है।"
        }), 400

    category_key, category_name = HINDI_QUIZ_CATEGORIES[category]
    student_id = session["student_id"]
    activity_title = f"{category_name} क्विज़"

    connection = get_connection()

    try:
        activity = connection.execute(
            "SELECT id FROM activities WHERE title = ? AND category = ? LIMIT 1",
            (activity_title, category_key)
        ).fetchone()

        if activity:
            activity_id = activity["id"]
        else:
            cursor = connection.execute(
                """
                INSERT INTO activities (title, category, description)
                VALUES (?, ?, ?)
                """,
                (
                    activity_title,
                    category_key,
                    f"हिंदी में दस प्रश्नों का {category_name} अभ्यास क्विज़"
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
            (student_id, category_key)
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
                (student_id, category_key, score)
            )

        connection.commit()

        return jsonify({
            "success": True,
            "message": "आपका क्विज़ परिणाम सहेज लिया गया है!"
        })

    except Exception:
        connection.rollback()
        return jsonify({
            "success": False,
            "message": "परिणाम सहेजने में समस्या हुई। कृपया फिर से प्रयास करें।"
        }), 500

    finally:
        connection.close()
