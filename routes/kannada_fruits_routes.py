from flask import Blueprint, render_template, session, redirect, url_for

kannada_fruits_bp = Blueprint("kannada_fruits", __name__)

@kannada_fruits_bp.route("/kannada/fruits-vegetables")
def kannada_fruits_learning():
    return render_template(
        "learning/kannada_fruits.html",
        student_name=session.get("student_name", "Guest")
    )
