from firebase_service import get_firestore_db


DASHBOARD_CATEGORIES = [
    "alphabets",
    "numbers",
    "colors",
    "shapes",
    "mathematics"
]


def get_student_progress(uid):
    """
    Retrieve quiz results and calculate dashboard statistics
    for one Firebase student.
    """

    uid = str(uid).strip()

    if not uid:
        raise ValueError("Student ID is missing.")

    db = get_firestore_db()
    student_ref = db.collection("students").document(uid)

    student_doc = student_ref.get()

    if not student_doc.exists:
        raise ValueError("Student profile was not found.")

    # Retrieve quiz history, newest first.
    results_query = (
        student_ref.collection("quiz_results")
        .order_by("created_at", direction="DESCENDING")
        .stream()
    )

    all_results = []

    for document in results_query:
        result = document.to_dict()

        created_at = result.get("created_at")

        if created_at:
            result["created_at"] = created_at.strftime(
                "%Y-%m-%d %H:%M"
            )
        else:
            result["created_at"] = "Date unavailable"

        result["id"] = document.id
        all_results.append(result)

    total_quizzes = len(all_results)

    correct_answers = sum(
        int(result.get("score", 0))
        for result in all_results
    )

    total_questions = sum(
        int(result.get("total_questions", 0))
        for result in all_results
    )

    accuracy = (
        round((correct_answers / total_questions) * 100)
        if total_questions else 0
    )

    # Retrieve category-level progress.
    progress_documents = (
        student_ref.collection("progress").stream()
    )

    progress_lookup = {}

    for document in progress_documents:
        progress_lookup[document.id] = document.to_dict()

    category_progress = []

    for category in DASHBOARD_CATEGORIES:
        row = progress_lookup.get(category, {})

        completed = int(row.get("completed_count", 0))
        correct = int(row.get("correct_count", 0))

        category_progress.append({
            "name": category.capitalize(),
            "completed": completed,
            "correct": correct,
            "percentage": round(
                (correct / (completed * 10)) * 100
            ) if completed else 0
        })

    return {
        "total_quizzes": total_quizzes,
        "correct_answers": correct_answers,
        "total_questions": total_questions,
        "accuracy": accuracy,
        "category_progress": category_progress,
        "recent_results": all_results[:10]
    }
