from werkzeug.security import generate_password_hash, check_password_hash
from database.db import get_connection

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
    import secrets

    email = email.strip().lower()
    name = name.strip()

    with get_connection() as connection:
        existing = connection.execute(
            "SELECT * FROM students WHERE firebase_uid = ?",
            (uid,)
        ).fetchone()

        if existing:
            return dict(existing)

        email_record = connection.execute(
            "SELECT * FROM students WHERE email = ? COLLATE NOCASE",
            (email,)
        ).fetchone()

        if email_record:
            raise ValueError("This email is already linked to another student.")

        internal_username = "firebase_" + uid
        unused_password_hash = generate_password_hash(
            secrets.token_urlsafe(48)
        )

        cursor = connection.execute("""
            INSERT INTO students
                (name, age, username, password_hash, firebase_uid, email)
            VALUES (?, ?, ?, ?, ?, ?)
        """, (
            name,
            age,
            internal_username,
            unused_password_hash,
            uid,
            email
        ))

        student = connection.execute(
            "SELECT * FROM students WHERE id = ?",
            (cursor.lastrowid,)
        ).fetchone()

        return dict(student)


def get_firebase_student(uid):
    with get_connection() as connection:
        student = connection.execute(
            "SELECT * FROM students WHERE firebase_uid = ?",
            (uid,)
        ).fetchone()

    return dict(student) if student else None
