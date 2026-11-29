from firebase_admin import firestore
from firebase_service import get_firestore_db


def create_advertisement(
    title,
    url,
    media_type,
    public_id,
    resource_type
):
    title = str(title).strip()
    url = str(url).strip()
    media_type = str(media_type).strip().lower()
    public_id = str(public_id).strip()
    resource_type = str(resource_type).strip().lower()

    if not title or len(title) > 120:
        raise ValueError("Advertisement title must contain 1–120 characters.")

    if not url or not public_id:
        raise ValueError("Advertisement media information is missing.")

    if media_type not in ("image", "video"):
        raise ValueError("Invalid advertisement media type.")

    if resource_type not in ("image", "video"):
        raise ValueError("Invalid Cloudinary resource type.")

    db = get_firestore_db()
    advertisement_ref = db.collection("advertisements").document()

    advertisement_ref.set({
        "title": title,
        "url": url,
        "media_type": media_type,
        "public_id": public_id,
        "resource_type": resource_type,
        "is_active": True,
        "display_order": 0,
        "created_at": firestore.SERVER_TIMESTAMP,
        "updated_at": firestore.SERVER_TIMESTAMP
    })

    return advertisement_ref.id


def _get_advertisements():
    db = get_firestore_db()
    documents = db.collection("advertisements").stream()

    advertisements = []

    for document in documents:
        advertisement = document.to_dict()
        advertisement["id"] = document.id
        advertisements.append(advertisement)

    advertisements.sort(
        key=lambda item: (
            item.get("created_at").timestamp()
            if hasattr(item.get("created_at"), "timestamp")
            else 0
        ),
        reverse=True
    )

    return advertisements


def get_active_advertisements():
    advertisements = _get_advertisements()

    active = [
        item for item in advertisements
        if item.get("is_active", True)
    ]

    active.sort(
        key=lambda item: (
            item.get("display_order", 0),
            item.get("created_at").timestamp()
            if hasattr(item.get("created_at"), "timestamp")
            else 0
        )
    )

    return active


def get_all_advertisements():
    return _get_advertisements()


def set_advertisement_status(ad_id, is_active):
    db = get_firestore_db()
    advertisement_ref = db.collection("advertisements").document(str(ad_id))

    if not advertisement_ref.get().exists:
        return False

    advertisement_ref.update({
        "is_active": bool(is_active),
        "updated_at": firestore.SERVER_TIMESTAMP
    })

    return True


def delete_advertisement(ad_id):
    db = get_firestore_db()
    advertisement_ref = db.collection("advertisements").document(str(ad_id))

    document = advertisement_ref.get()

    if not document.exists:
        return None

    advertisement = document.to_dict()

    advertisement_ref.delete()

    return {
        "public_id": advertisement.get("public_id"),
        "resource_type": advertisement.get("resource_type"),
        "url": advertisement.get("url")
    }


def get_advertisement(ad_id):
    db = get_firestore_db()
    advertisement_ref = db.collection("advertisements").document(str(ad_id))
    document = advertisement_ref.get()

    if not document.exists:
        return None

    advertisement = document.to_dict()
    advertisement["id"] = document.id

    return advertisement
