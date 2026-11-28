from flask import Blueprint, render_template, session, redirect, url_for

kannada_bp = Blueprint("kannada", __name__)

@kannada_bp.route("/kannada")
def kannada_learning():
    return render_template(
        "learning/kannada.html",
        student_name=session.get("student_name", "Guest")
    )


@kannada_bp.route("/kannada/numbers")
def kannada_numbers():
    return render_template(
        "learning/kannada_numbers.html",
        student_name=session.get("student_name", "Guest")
    )


@kannada_bp.route("/kannada/colors")
def kannada_colors():
    return render_template(
        "learning/kannada_colors.html",
        student_name=session.get("student_name", "Guest")
    )


@kannada_bp.route("/kannada/shapes")
def kannada_shapes():
    return render_template(
        "learning/kannada_shapes.html",
        student_name=session.get("student_name", "Guest")
    )


@kannada_bp.route("/kannada/mathematics")
def kannada_mathematics():
    return render_template(
        "learning/kannada_mathematics.html",
        student_name=session.get("student_name", "Guest")
    )
