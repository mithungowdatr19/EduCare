from flask import Blueprint, render_template, session, redirect, url_for

kannada_animals_bp = Blueprint("kannada_animals", __name__)

@kannada_animals_bp.route("/kannada/animals-birds")
def kannada_animals_learning():
    return render_template(
        "learning/kannada_animals.html",
        student_name=session.get("student_name", "Guest")
    )
