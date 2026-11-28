from flask import Blueprint, render_template, session, redirect, url_for

animals_bp = Blueprint("animals", __name__)

@animals_bp.route("/animals-birds")
def animals_learning():
    return render_template(
        "learning/animals.html",
        student_name=session.get("student_name", "Guest")
    )
