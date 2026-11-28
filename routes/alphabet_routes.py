from flask import Blueprint, render_template, session, redirect, url_for

alphabet_bp = Blueprint("alphabet", __name__)

@alphabet_bp.route("/alphabet")
def alphabet_learning():
    return render_template(
        "learning/alphabet.html",
        student_name=session.get("student_name", "Guest")
    )
