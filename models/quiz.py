from firebase_admin import firestore
from firebase_service import get_firestore_db


def save_quiz_result(uid, category, title, score, total):
    """
    Save a quiz result and update the student's category progress
    in Cloud Firestore.
    """

    uid = str(uid).strip()
    category = str(category).strip()
    title = str(title).strip()

    score = int(score)
    total = int(total)

    if not uid or not category or not title:
        raise ValueError("Quiz information is incomplete.")

    if total <= 0 or score < 0 or score > total:
        raise ValueError("Invalid quiz score.")

    db = get_firestore_db()

    student_ref = db.collection("students").document(uid)

    # Confirm that the student profile exists.
    student_doc = student_ref.get()

    if not student_doc.exists:
        raise ValueError("Student profile was not found.")

    # Create a unique document for this quiz attempt.
    result_ref = student_ref.collection("quiz_results").document()

    # One progress document per quiz category.
    progress_ref = student_ref.collection("progress").document(category)

    batch = db.batch()

    batch.set(result_ref, {
        "category": category,
        "title": title,
        "score": score,
        "total_questions": total,
        "created_at": firestore.SERVER_TIMESTAMP
    })

    batch.set(progress_ref, {
        "category": category,
        "completed_count": firestore.Increment(1),
        "correct_count": firestore.Increment(score),
        "updated_at": firestore.SERVER_TIMESTAMP
    }, merge=True)

    batch.commit()

    return True
