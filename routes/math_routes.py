from flask import Blueprint, render_template, session, redirect, url_for

math_bp = Blueprint("math", __name__)

@math_bp.route("/mathematics")
def mathematics_learning():
    return render_template(
        "learning/mathematics.html",
        student_name=session.get("student_name", "Guest")
    )
