from flask import Blueprint, jsonify, request, session
from firebase_admin import firestore

from firebase_service import get_firestore_db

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


@firestore.transactional
def record_item_transaction(
    transaction,
    student_ref,
    item_ref,
    progress_ref,
    total_items,
    language,
    category,
    item_key
):
    """Atomically record a new lesson item and update its progress."""

    student_doc = student_ref.get(transaction=transaction)
    item_doc = item_ref.get(transaction=transaction)
    progress_doc = progress_ref.get(transaction=transaction)

    if not student_doc.exists:
        raise ValueError("Student profile was not found.")

    if progress_doc.exists:
        progress_data = progress_doc.to_dict()
        completed_items = int(
            progress_data.get("completed_items", 0)
        )
    else:
        completed_items = 0

    # Increment only when this item has not already been completed.
    if not item_doc.exists:

        completed_items += 1

        transaction.create(item_ref, {
            "language": language,
            "category": category,
            "item_key": item_key,
            "completed_at": firestore.SERVER_TIMESTAMP
        })

        transaction.set(progress_ref, {
            "completed_items": completed_items,
            "total_items": total_items,
            "is_completed": completed_items == total_items,
            "updated_at": firestore.SERVER_TIMESTAMP
        }, merge=True)

    return completed_items


@lesson_progress_bp.route(
    "/api/lesson-progress/item",
    methods=["POST"]
)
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

    student_id = str(session["student_id"])

    try:
        db = get_firestore_db()

        student_ref = (
            db.collection("students").document(student_id)
        )

        # All identifiers come from the validated catalogue.
        progress_id = f"{language}__{category}"
        item_id = f"{language}__{category}__{item_key}"

        progress_ref = (
            student_ref.collection("lesson_progress")
            .document(progress_id)
        )

        item_ref = (
            student_ref.collection("lesson_items")
            .document(item_id)
        )

        transaction = db.transaction()

        completed_items = record_item_transaction(
            transaction,
            student_ref,
            item_ref,
            progress_ref,
            total_items,
            language,
            category,
            item_key
        )

        is_completed = completed_items == total_items

        return jsonify({
            "success": True,
            "language": language,
            "category": category,
            "completed_items": completed_items,
            "total_items": total_items,
            "percentage": round(
                completed_items / total_items * 100
            ),
            "is_completed": is_completed
        }), 200

    except Exception:
        return jsonify({
            "error": "Unable to save lesson progress. Please try again."
        }), 500


@lesson_progress_bp.route(
    "/api/lesson-progress",
    methods=["GET"]
)
def get_lesson_progress():

    if "student_id" not in session:
        return jsonify({"error": "Login required"}), 401

    student_id = str(session["student_id"])

    try:
        db = get_firestore_db()

        student_ref = (
            db.collection("students").document(student_id)
        )

        student_doc = student_ref.get()

        if not student_doc.exists:
            return jsonify({
                "error": "Student profile was not found."
            }), 404

        rows = (
            student_ref.collection("lesson_progress").stream()
        )

        progress = {}

        for document in rows:
            row = document.to_dict()

            # Recover language and category from the document ID.
            language, category = document.id.split("__", 1)

            updated_at = row.get("updated_at")

            if updated_at and hasattr(updated_at, "isoformat"):
                updated_at = updated_at.isoformat()

            completed_items = int(
                row.get("completed_items", 0)
            )

            total_items = int(
                row.get("total_items", 0)
            )

            percentage = (
                round(completed_items / total_items * 100)
                if total_items else 0
            )

            progress.setdefault(language, {})[category] = {
                "completed_items": completed_items,
                "total_items": total_items,
                "percentage": percentage,
                "is_completed": bool(
                    row.get("is_completed", False)
                ),
                "updated_at": updated_at
            }

        return jsonify({
            "success": True,
            "progress": progress
        }), 200

    except Exception:
        return jsonify({
            "error": "Unable to retrieve lesson progress."
        }), 500
