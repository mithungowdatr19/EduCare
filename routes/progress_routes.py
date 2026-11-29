from flask import Blueprint, render_template, session, redirect, url_for

from models.progress import get_student_progress

progress_bp = Blueprint("progress", __name__)


@progress_bp.route("/student/progress")
def student_progress():

    if "student_id" not in session:
        return redirect(url_for("auth.login"))

    student_id = session["student_id"]

    try:
        progress_data = get_student_progress(student_id)

        return render_template(
            "student/progress.html",
            student_name=session["student_name"],
            total_quizzes=progress_data["total_quizzes"],
            correct_answers=progress_data["correct_answers"],
            total_questions=progress_data["total_questions"],
            accuracy=progress_data["accuracy"],
            category_progress=progress_data["category_progress"],
            recent_results=progress_data["recent_results"]
        )

    except Exception:
        # Keep database errors out of the page.
        raise
