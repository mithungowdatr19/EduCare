from flask import Blueprint, render_template, session, redirect, url_for

number_bp = Blueprint("number", __name__)

@number_bp.route("/numbers")
def number_learning():
    return render_template(
        "learning/numbers.html",
        student_name=session.get("student_name", "Guest")
    )
