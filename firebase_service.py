import os
from pathlib import Path

import firebase_admin
from firebase_admin import auth, credentials


BASE_DIR = Path(__file__).resolve().parent

DEFAULT_CREDENTIAL_PATH = (
    BASE_DIR
    / "instance"
    / "educare-d4f76-firebase-adminsdk-fbsvc-7efccb0cfa.json"
)


def get_firebase_app():
    try:
        return firebase_admin.get_app()
    except ValueError:
        credential_path = Path(
            os.environ.get(
                "FIREBASE_SERVICE_ACCOUNT",
                str(DEFAULT_CREDENTIAL_PATH)
            )
        )

        if not credential_path.is_file():
            raise FileNotFoundError(
                "Firebase Admin SDK credential file was not found."
            )

        credential = credentials.Certificate(str(credential_path))

        return firebase_admin.initialize_app(
            credential,
            {"projectId": "educare-d4f76"}
        )


def verify_student_token(id_token):
    if not id_token:
        raise ValueError("Firebase ID token is missing.")

    app = get_firebase_app()

    decoded_token = auth.verify_id_token(id_token, app=app)

    if decoded_token.get("firebase", {}).get("sign_in_provider") == "anonymous":
        raise ValueError("Anonymous authentication is not allowed.")

    return decoded_token

def get_firestore_db():
    """Return the Cloud Firestore client using the existing Firebase app."""
    from firebase_admin import firestore

    app = get_firebase_app()
    return firestore.client(app=app)
