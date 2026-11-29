from firebase_admin import firestore
from firebase_service import get_firestore_db


def create_activity(title, category, description="", difficulty=1):
    title = str(title).strip()
    category = str(category).strip()
    description = str(description).strip()
    difficulty = int(difficulty)

    if not title or len(title) > 120:
        raise ValueError("Activity title must contain 1–120 characters.")

    if not category or len(category) > 80:
        raise ValueError("Please enter a valid activity category.")

    if difficulty < 1 or difficulty > 5:
        raise ValueError("Difficulty must be between 1 and 5.")

    db = get_firestore_db()
    activity_ref = db.collection("activities").document()

    activity_ref.set({
        "title": title,
        "category": category,
        "description": description,
        "difficulty": difficulty,
        "created_at": firestore.SERVER_TIMESTAMP,
        "updated_at": firestore.SERVER_TIMESTAMP
    })

    return activity_ref.id


def get_all_activities():
    db = get_firestore_db()
    documents = db.collection("activities").stream()

    activities = []
    for document in documents:
        activity = document.to_dict()
        activity["id"] = document.id
        activities.append(activity)

    activities.sort(
        key=lambda item: (
            item.get("created_at").timestamp()
            if hasattr(item.get("created_at"), "timestamp")
            else 0
        ),
        reverse=True
    )
    return activities


def update_activity(activity_id, title, category, description="", difficulty=1):
    title = str(title).strip()
    category = str(category).strip()
    description = str(description).strip()
    difficulty = int(difficulty)

    if not title or len(title) > 120:
        raise ValueError("Activity title must contain 1–120 characters.")

    if not category or len(category) > 80:
        raise ValueError("Please enter a valid activity category.")

    if difficulty < 1 or difficulty > 5:
        raise ValueError("Difficulty must be between 1 and 5.")

    db = get_firestore_db()
    activity_ref = db.collection("activities").document(str(activity_id))

    if not activity_ref.get().exists:
        return False

    activity_ref.update({
        "title": title,
        "category": category,
        "description": description,
        "difficulty": difficulty,
        "updated_at": firestore.SERVER_TIMESTAMP
    })

    return True


def delete_activity(activity_id):
    db = get_firestore_db()
    activity_ref = db.collection("activities").document(str(activity_id))

    if not activity_ref.get().exists:
        return False

    activity_ref.delete()
    return True
