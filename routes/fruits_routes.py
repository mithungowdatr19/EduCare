from flask import Blueprint, render_template, session, redirect, url_for

fruits_bp = Blueprint("fruits", __name__)

@fruits_bp.route("/fruits-vegetables")
def fruits_learning():
    return render_template(
        "learning/fruits.html",
        student_name=session.get("student_name", "Guest")
    )
