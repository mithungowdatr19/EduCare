from werkzeug.security import generate_password_hash, check_password_hash
from database.db import get_connection


def create_teacher(name, username, password):
    password_hash = generate_password_hash(password)

    try:
        with get_connection() as connection:
            connection.execute(
                """
                INSERT INTO teachers (name, username, password_hash)
                VALUES (?, ?, ?)
                """,
                (name, username, password_hash)
            )
        return True
    except Exception as error:
        if "UNIQUE constraint failed" in str(error):
            return False
        raise


def authenticate_teacher(username, password):
    with get_connection() as connection:
        teacher = connection.execute(
            "SELECT * FROM teachers WHERE username = ?",
            (username,)
        ).fetchone()

    if teacher and check_password_hash(teacher["password_hash"], password):
        return dict(teacher)

    return None
