import hashlib

from werkzeug.security import generate_password_hash, check_password_hash
from firebase_admin import firestore
from firebase_service import get_firestore_db


def _teacher_document_id(username):
    normalized = str(username).strip().lower()
    return hashlib.sha256(normalized.encode("utf-8")).hexdigest()


def create_teacher(name, username, password):
    name = str(name).strip()
    username = str(username).strip()
    password = str(password)

    if not name or not username or len(password) < 10:
        raise ValueError("Valid teacher details are required.")

    db = get_firestore_db()
    teacher_ref = db.collection("teachers").document(
        _teacher_document_id(username)
    )

    existing = teacher_ref.get()

    # Do not overwrite an existing teacher's password on app startup.
    if existing.exists:
        return True

    teacher_ref.create({
        "name": name,
        "username": username,
        "username_normalized": username.lower(),
        "password_hash": generate_password_hash(password),
        "created_at": firestore.SERVER_TIMESTAMP,
        "updated_at": firestore.SERVER_TIMESTAMP
    })

    return True


def authenticate_teacher(username, password):
    username = str(username).strip()
    password = str(password)

    if not username or not password:
        return None

    db = get_firestore_db()
    teacher_ref = db.collection("teachers").document(
        _teacher_document_id(username)
    )

    teacher_doc = teacher_ref.get()

    if not teacher_doc.exists:
        return None

    teacher = teacher_doc.to_dict()

    if not check_password_hash(
        teacher.get("password_hash", ""),
        password
    ):
        return None

    return {
        "id": teacher_doc.id,
        "name": teacher.get("name", "Teacher"),
        "username": teacher.get("username", username)
    }
