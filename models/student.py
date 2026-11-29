from werkzeug.security import generate_password_hash, check_password_hash
from database.db import get_connection
from firebase_service import get_firestore_db

def create_student(name, age, username, password):
    password_hash = generate_password_hash(password)

    try:
        with get_connection() as connection:
            connection.execute("""
                INSERT INTO students (name, age, username, password_hash)
                VALUES (?, ?, ?, ?)
            """, (name, age, username, password_hash))
        return True
    except Exception as error:
        if "UNIQUE constraint failed" in str(error):
            return False
        raise

def authenticate_student(username, password):
    with get_connection() as connection:
        student = connection.execute(
            "SELECT * FROM students WHERE username = ?",
            (username,)
        ).fetchone()

    if student and check_password_hash(student["password_hash"], password):
        return dict(student)

    return None



def create_firebase_student(uid, email, name, age):
    """Create or retrieve a student profile in Cloud Firestore."""
    from firebase_admin import firestore
    from google.api_core.exceptions import AlreadyExists

    uid = str(uid).strip()
    email = str(email).strip().lower()
    name = str(name).strip()

    if not uid or not email or not name:
        raise ValueError("Student details are incomplete.")

    db = get_firestore_db()
    student_ref = db.collection("students").document(uid)

    # Return an existing profile without overwriting student information.
    existing = student_ref.get()

    if existing.exists:
        student = existing.to_dict()
        if student.get("email", "").lower() != email:
            raise ValueError(
                "Your account email does not match the student profile."
            )
        student["id"] = uid
        return student

    # Prevent one email from being linked to multiple student profiles.
    email_matches = (
        db.collection("students")
        .where("email", "==", email)
        .limit(1)
        .stream()
    )

    for record in email_matches:
        if record.id != uid:
            raise ValueError(
                "This email is already linked to another student."
            )

    profile = {
        "firebase_uid": uid,
        "email": email,
        "name": name,
        "age": int(age),
        "created_at": firestore.SERVER_TIMESTAMP,
        "updated_at": firestore.SERVER_TIMESTAMP
    }

    try:
        student_ref.create(profile)
    except AlreadyExists:
        # Handle a simultaneous registration for the same Firebase UID.
        existing = student_ref.get()
        if not existing.exists:
            raise

        profile = existing.to_dict()
        if profile.get("email", "").lower() != email:
            raise ValueError(
                "Your account email does not match the student profile."
            )

    profile["id"] = uid
    return profile


def get_firebase_student(uid):
    """Retrieve a student profile from Cloud Firestore."""
    db = get_firestore_db()
    student_ref = db.collection("students").document(str(uid))
    student_doc = student_ref.get()

    if not student_doc.exists:
        return None

    student = student_doc.to_dict()
    student["id"] = student_doc.id
    return student
