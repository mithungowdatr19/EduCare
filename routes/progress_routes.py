from flask import Blueprint, render_template, session, redirect, url_for
from database.db import get_connection

progress_bp = Blueprint("progress", __name__)

@progress_bp.route("/student/progress")
def student_progress():
    if "student_id" not in session:
        return redirect(url_for("auth.login"))

    student_id = session["student_id"]

    with get_connection() as connection:
        summary = connection.execute(
            """
            SELECT
                COUNT(*) AS total_quizzes,
                COALESCE(SUM(score), 0) AS correct_answers,
                COALESCE(SUM(total_questions), 0) AS total_questions
            FROM quiz_results
            WHERE student_id = ?
            """,
            (student_id,)
        ).fetchone()

        recent_results = connection.execute(
            """
            SELECT
                a.category,
                a.title,
                q.score,
                q.total_questions,
                q.created_at
            FROM quiz_results q
            LEFT JOIN activities a ON a.id = q.activity_id
            WHERE q.student_id = ?
            ORDER BY q.created_at DESC, q.id DESC
            LIMIT 10
            """,
            (student_id,)
        ).fetchall()

        progress_rows = connection.execute(
            """
            SELECT
                category,
                SUM(completed_count) AS completed_count,
                SUM(correct_count) AS correct_count
            FROM progress
            WHERE student_id = ?
            GROUP BY category
            """,
            (student_id,)
        ).fetchall()

    total_quizzes = summary["total_quizzes"] or 0
    correct_answers = summary["correct_answers"] or 0
    total_questions = summary["total_questions"] or 0

    accuracy = (
        round((correct_answers / total_questions) * 100)
        if total_questions else 0
    )

    categories = ["alphabets", "numbers", "colors", "shapes", "mathematics"]
    progress_lookup = {row["category"]: row for row in progress_rows}

    category_progress = []

    for category in categories:
        row = progress_lookup.get(category)

        completed = row["completed_count"] if row else 0
        correct = row["correct_count"] if row else 0

        category_progress.append({
            "name": category.capitalize(),
            "completed": completed,
            "correct": correct,
            "percentage": round((correct / (completed * 10)) * 100)
                if completed else 0
        })

    return render_template(
        "student/progress.html",
        student_name=session["student_name"],
        total_quizzes=total_quizzes,
        correct_answers=correct_answers,
        total_questions=total_questions,
        accuracy=accuracy,
        category_progress=category_progress,
        recent_results=recent_results
    )
