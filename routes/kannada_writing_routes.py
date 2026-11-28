from flask import Blueprint, render_template, session, redirect, url_for

kannada_writing_bp = Blueprint("kannada_writing", __name__)

@kannada_writing_bp.route("/kannada/write-to-know")
def kannada_write_to_know():
    if "student_id" not in session:
        return redirect(url_for("auth.login"))

    return render_template(
        "learning/kannada_write_to_know.html",
        student_name=session.get("student_name", "Student")
    )
