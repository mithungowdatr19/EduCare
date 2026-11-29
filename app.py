import os
from datetime import timedelta
from flask import Flask, render_template, jsonify, session, redirect, url_for
from database.db import initialize_database
from models.teacher import create_teacher
from routes.auth_routes import auth_bp
from routes.hindi_routes import hindi_bp
from routes.alphabet_routes import alphabet_bp
from routes.kannada_routes import kannada_bp
from routes.kannada_fruits_routes import kannada_fruits_bp
from routes.kannada_animals_routes import kannada_animals_bp
from routes.animals_routes import animals_bp
from routes.fruits_routes import fruits_bp
from routes.number_routes import number_bp
from routes.color_routes import color_bp
from routes.shape_routes import shape_bp
from routes.math_routes import math_bp
from routes.quiz_routes import quiz_bp
from routes.kannada_quiz_routes import kannada_quiz_bp
from routes.progress_routes import progress_bp
from routes.lesson_progress_routes import lesson_progress_bp
from routes.write_know_routes import write_know_bp
from routes.kannada_writing_routes import kannada_writing_bp
from routes.teacher_routes import teacher_bp

app = Flask(__name__)
app.config['MAX_CONTENT_LENGTH'] = 26 * 1024 * 1024
app.config["SECRET_KEY"] = os.environ.get(
    "SECRET_KEY", "educare-development-only-change-before-deployment"
)

# Keep authenticated student sessions active for up to 30 days.
app.config["PERMANENT_SESSION_LIFETIME"] = timedelta(days=30)
app.config["SESSION_REFRESH_EACH_REQUEST"] = True

if os.environ.get("RENDER") and not os.environ.get("SECRET_KEY"):
    raise RuntimeError("SECRET_KEY must be configured in the Render environment.")

initialize_database()

def initialize_default_teacher():
    name = os.environ.get("TEACHER_NAME", "").strip()
    username = os.environ.get("TEACHER_USERNAME", "").strip()
    password = os.environ.get("TEACHER_PASSWORD", "")

    if not any((name, username, password)):
        return

    if not all((name, username, password)):
        raise RuntimeError("All three teacher environment variables are required.")

    if len(password) < 10:
        raise RuntimeError("TEACHER_PASSWORD must contain at least 10 characters.")

    create_teacher(name, username, password)


initialize_default_teacher()



app.register_blueprint(auth_bp)
app.register_blueprint(hindi_bp)
app.register_blueprint(alphabet_bp)
app.register_blueprint(kannada_bp)
app.register_blueprint(kannada_fruits_bp)
app.register_blueprint(kannada_animals_bp)
app.register_blueprint(animals_bp)
app.register_blueprint(fruits_bp)
app.register_blueprint(number_bp)
app.register_blueprint(color_bp)
app.register_blueprint(shape_bp)
app.register_blueprint(math_bp)
app.register_blueprint(quiz_bp)
app.register_blueprint(kannada_quiz_bp)
app.register_blueprint(progress_bp)
app.register_blueprint(lesson_progress_bp)
app.register_blueprint(write_know_bp)
app.register_blueprint(kannada_writing_bp)
app.register_blueprint(teacher_bp)

@app.route("/")
def home():
    if session.get("student_id"):
        return redirect(url_for("student_dashboard"))
    return render_template("index.html")

@app.route("/health")
def health():
    return jsonify({
        "status": "success",
        "application": "Smart Learn",
        "message": "Backend is running successfully"
    })

@app.route("/about")
def about():
    return jsonify({
        "project": "Smart Learn",
        "purpose": "Accessible interactive learning",
        "modules": [
            "Alphabet Learning",
            "Number Learning",
            "Colors and Shapes",
            "Basic Mathematics",
            "Picture Recognition",
            "Interactive Quizzes",
            "Adaptive Learning",
            "Student Progress"
        ]
    })

@app.route("/student/dashboard")
def student_dashboard():
    return render_template(
        "student/dashboard.html",
        student_name=session.get("student_name", "Guest")
    )


@app.route("/student/english")
def english_hub():
    return render_template(
        "student/english_hub.html",
        student_name=session.get("student_name", "Guest")
    )


@app.route("/student/kannada")
def kannada_hub():
    return render_template(
        "student/kannada_hub.html",
        student_name=session.get("student_name", "Guest")
    )

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
