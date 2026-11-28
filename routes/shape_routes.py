from flask import Blueprint, render_template, session, redirect, url_for

shape_bp = Blueprint("shape", __name__)

@shape_bp.route("/shapes")
def shape_learning():
    return render_template(
        "learning/shapes.html",
        student_name=session.get("student_name", "Guest")
    )
