from flask import (
    Blueprint, render_template, request, redirect,
    url_for, session, jsonify
)

from models.student import (
    create_firebase_student,
    get_firebase_student
)
from firebase_service import verify_student_token

auth_bp = Blueprint("auth", __name__)


@auth_bp.route("/register", methods=["GET"])
def register():
    if session.get("student_id"):
        return redirect(url_for("student_dashboard"))
    return render_template("register.html")


@auth_bp.route("/login", methods=["GET"])
def login():
    if session.get("student_id"):
        return redirect(url_for("student_dashboard"))
    return render_template("login.html")


@auth_bp.route("/firebase-session", methods=["POST"])
def firebase_session():
    data = request.get_json(silent=True) or {}

    authorization = request.headers.get("Authorization", "")
    if not authorization.startswith("Bearer "):
        return jsonify({
            "success": False,
            "message": "Authentication token is missing."
        }), 401

    id_token = authorization.split(" ", 1)[1].strip()

    try:
        decoded_token = verify_student_token(id_token)
    except Exception:
        return jsonify({
            "success": False,
            "message": "Firebase authentication failed. Please sign in again."
        }), 401

    uid = decoded_token.get("uid")
    email = decoded_token.get("email", "").strip().lower()

    if not uid or not email:
        return jsonify({
            "success": False,
            "message": "Your Firebase account does not contain a valid email."
        }), 400

    mode = data.get("mode")

    try:
        if mode == "register":
            name = str(data.get("name", "")).strip()
            age_value = data.get("age")

            if not name or len(name) > 100:
                return jsonify({
                    "success": False,
                    "message": "Please enter a valid full name."
                }), 400

            try:
                age = int(age_value)
                if age < 1 or age > 120:
                    raise ValueError
            except (ValueError, TypeError):
                return jsonify({
                    "success": False,
                    "message": "Please enter a valid age."
                }), 400

            student = create_firebase_student(
                uid=uid,
                email=email,
                name=name,
                age=age
            )

        elif mode == "login":
            student = get_firebase_student(uid)

            if not student:
                return jsonify({
                    "success": False,
                    "message": "No EduCare student profile was found. Please create an account first."
                }), 404

            if student.get("email", "").lower() != email:
                return jsonify({
                    "success": False,
                    "message": "Your account email does not match the student profile."
                }), 403

        else:
            return jsonify({
                "success": False,
                "message": "Invalid authentication request."
            }), 400

    except ValueError as error:
        return jsonify({
            "success": False,
            "message": str(error)
        }), 409

    except Exception:
        return jsonify({
            "success": False,
            "message": "Unable to create or load your student profile."
        }), 500

    session.clear()
    session.permanent = True
    session["student_id"] = student["id"]
    session["student_name"] = student["name"]

    return jsonify({
        "success": True,
        "message": "Authentication successful.",
        "redirect": url_for("student_dashboard"),
        "student": {
            "name": student["name"],
            "email": email
        }
    })


@auth_bp.route("/logout")
def logout():
    session.clear()
    return redirect(url_for("home"))
