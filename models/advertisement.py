from database.db import get_connection


def create_advertisement(title, filename, media_type):
    with get_connection() as connection:
        connection.execute(
            """INSERT INTO advertisements (title, filename, media_type)
               VALUES (?, ?, ?)""",
            (title, filename, media_type)
        )


def get_active_advertisements():
    with get_connection() as connection:
        rows = connection.execute(
            """SELECT * FROM advertisements
               WHERE is_active = 1
               ORDER BY display_order, id DESC"""
        ).fetchall()
    return [dict(row) for row in rows]


def get_all_advertisements():
    with get_connection() as connection:
        rows = connection.execute(
            "SELECT * FROM advertisements ORDER BY created_at DESC"
        ).fetchall()
    return [dict(row) for row in rows]


def set_advertisement_status(ad_id, is_active):
    with get_connection() as connection:
        connection.execute(
            "UPDATE advertisements SET is_active = ? WHERE id = ?",
            (int(bool(is_active)), ad_id)
        )


def delete_advertisement(ad_id):
    with get_connection() as connection:
        row = connection.execute(
            "SELECT filename FROM advertisements WHERE id = ?",
            (ad_id,)
        ).fetchone()

        if row:
            connection.execute(
                "DELETE FROM advertisements WHERE id = ?",
                (ad_id,)
            )
            return row["filename"]

    return None
