from flask import Blueprint, jsonify, request, session
from database.db import get_connection

lesson_progress_bp = Blueprint("lesson_progress", __name__)

# Server-controlled learning catalogue.
# Numeric item keys are zero-based indexes.
LESSON_CATALOGUE = {
    "english": {
        "alphabets": 26,
        "numbers": 100,
        "colors": 20,
        "shapes": 20,
        "mathematics": ["addition", "subtraction"],
        "animals_birds": 40,
        "fruits_vegetables": 40,
    },
    "kannada": {
        "varnamala": 51,
        "numbers": 100,
        "colors": 20,
        "shapes": 20,
        "mathematics": ["addition", "subtraction"],
        "animals_birds": 40,
        "fruits_vegetables": 40,
    },
    "hindi": {
        "varnamala": 52,
        "numbers": 100,
        "colors": 20,
        "shapes": 20,
        "mathematics": ["addition", "subtraction"],
        "animals_birds": 40,
        "fruits_vegetables": 40,
    },
}


def get_valid_item(language, category, item_key):
    """Validate an item against the server-controlled catalogue."""
    if language not in LESSON_CATALOGUE:
        return None

    if category not in LESSON_CATALOGUE[language]:
        return None

    allowed_items = LESSON_CATALOGUE[language][category]

    if isinstance(allowed_items, list):
        if item_key not in allowed_items:
            return None
        return len(allowed_items)

    try:
        item_index = int(item_key)
    except (TypeError, ValueError):
        return None

    if str(item_index) != str(item_key):
        return None

    if item_index < 0 or item_index >= allowed_items:
        return None

    return allowed_items


@lesson_progress_bp.route("/api/lesson-progress/item", methods=["POST"])
def record_lesson_item():
    if "student_id" not in session:
        return jsonify({"error": "Login required"}), 401

    data = request.get_json(silent=True) or {}

    language = data.get("language")
    category = data.get("category")
    item_key = data.get("item_key")

    if not all(isinstance(value, str) for value in (
        language, category, item_key
    )):
        return jsonify({"error": "Invalid request data"}), 400

    if language not in LESSON_CATALOGUE:
        return jsonify({"error": "Invalid language"}), 400

    total_items = get_valid_item(language, category, item_key)

    if total_items is None:
        return jsonify({"error": "Invalid lesson or item"}), 400

    student_id = session["student_id"]

    with get_connection() as connection:
        connection.execute(
            """
            INSERT OR IGNORE INTO lesson_item_progress
                (student_id, language, category, item_key)
            VALUES (?, ?, ?, ?)
            """,
            (student_id, language, category, item_key)
        )

        completed_items = connection.execute(
            """
            SELECT COUNT(*) AS total
            FROM lesson_item_progress
            WHERE student_id = ?
              AND language = ?
              AND category = ?
            """,
            (student_id, language, category)
        ).fetchone()["total"]

        is_completed = int(completed_items == total_items)

        connection.execute(
            """
            INSERT INTO lesson_progress
                (student_id, language, category,
                 completed_items, total_items, is_completed, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
            ON CONFLICT(student_id, language, category)
            DO UPDATE SET
                completed_items = excluded.completed_items,
                total_items = excluded.total_items,
                is_completed = excluded.is_completed,
                updated_at = CURRENT_TIMESTAMP
            """,
            (
                student_id,
                language,
                category,
                completed_items,
                total_items,
                is_completed
            )
        )

    return jsonify({
        "success": True,
        "language": language,
        "category": category,
        "completed_items": completed_items,
        "total_items": total_items,
        "percentage": round(completed_items / total_items * 100),
        "is_completed": bool(is_completed)
    }), 200


@lesson_progress_bp.route("/api/lesson-progress", methods=["GET"])
def get_lesson_progress():
    if "student_id" not in session:
        return jsonify({"error": "Login required"}), 401

    student_id = session["student_id"]

    with get_connection() as connection:
        rows = connection.execute(
            """
            SELECT language, category, completed_items,
                   total_items, is_completed, updated_at
            FROM lesson_progress
            WHERE student_id = ?
            ORDER BY language, category
            """,
            (student_id,)
        ).fetchall()

    progress = {}

    for row in rows:
        progress.setdefault(row["language"], {})[row["category"]] = {
            "completed_items": row["completed_items"],
            "total_items": row["total_items"],
            "percentage": round(
                row["completed_items"] / row["total_items"] * 100
            ),
            "is_completed": bool(row["is_completed"]),
            "updated_at": row["updated_at"]
        }

    return jsonify({
        "success": True,
        "progress": progress
    }), 200
