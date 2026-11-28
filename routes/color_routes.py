from flask import Blueprint, render_template, session, redirect, url_for

color_bp = Blueprint("color", __name__)

@color_bp.route("/colors")
def color_learning():
    return render_template(
        "learning/colors.html",
        student_name=session.get("student_name", "Guest")
    )
