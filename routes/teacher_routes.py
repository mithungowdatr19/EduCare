import os
import uuid
from functools import wraps

from flask import (
    Blueprint, render_template, request, redirect,
    url_for, session, flash, jsonify, current_app
)
from werkzeug.utils import secure_filename
from PIL import Image, ImageOps, ImageFilter

from models.teacher import authenticate_teacher
from models.advertisement import (
    create_advertisement,
    get_active_advertisements,
    get_all_advertisements,
    set_advertisement_status,
    delete_advertisement
)

teacher_bp = Blueprint("teacher", __name__)

UPLOAD_FOLDER = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "static", "advertisements"
)

IMAGE_EXTENSIONS = {"jpg", "jpeg", "png", "webp"}
VIDEO_EXTENSIONS = {"mp4"}
MAX_FILE_SIZE = 25 * 1024 * 1024


AD_WIDTH = 1920
AD_HEIGHT = 1080


def prepare_advertisement_image(source_path, destination_path):
    """Prepare an advertisement as a 1920x1080 image without cropping."""

    with Image.open(source_path) as original:
        image = ImageOps.exif_transpose(original).convert("RGB")

        background = ImageOps.fit(
            image,
            (AD_WIDTH, AD_HEIGHT),
            method=Image.Resampling.LANCZOS
        ).filter(ImageFilter.GaussianBlur(radius=28))

        foreground = ImageOps.contain(
            image,
            (AD_WIDTH, AD_HEIGHT),
            method=Image.Resampling.LANCZOS
        )

        x = (AD_WIDTH - foreground.width) // 2
        y = (AD_HEIGHT - foreground.height) // 2
        background.paste(foreground, (x, y))

        background.save(
            destination_path,
            format="JPEG",
            quality=88,
            optimize=True,
            progressive=True
        )


def teacher_required(function):
    @wraps(function)
    def wrapper(*args, **kwargs):
        if "teacher_id" not in session:
            return redirect(url_for("teacher.login"))
        return function(*args, **kwargs)
    return wrapper


@teacher_bp.route("/teacher/login", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        username = request.form.get("username", "").strip()
        password = request.form.get("password", "")

        teacher = authenticate_teacher(username, password)

        if teacher:
            session.clear()
            session["teacher_id"] = teacher["id"]
            session["teacher_name"] = teacher["name"]
            return redirect(url_for("teacher.dashboard"))

        flash("Invalid teacher username or password.", "error")

    return render_template("teacher/login.html")


@teacher_bp.route("/teacher/logout")
@teacher_required
def logout():
    session.clear()
    return redirect(url_for("teacher.login"))


@teacher_bp.route("/teacher/advertisements")
@teacher_required
def dashboard():
    return render_template(
        "teacher/advertisements.html",
        teacher_name=session.get("teacher_name", "Teacher"),
        advertisements=get_all_advertisements()
    )


@teacher_bp.route("/teacher/advertisements/upload", methods=["POST"])
@teacher_required
def upload():
    title = request.form.get("title", "").strip()
    media = request.files.get("media")

    if not title or len(title) > 120 or not media or not media.filename:
        flash("Enter a title and select an image or MP4 video.", "error")
        return redirect(url_for("teacher.dashboard"))

    original_name = secure_filename(media.filename)
    if "." not in original_name:
        flash("Invalid file name.", "error")
        return redirect(url_for("teacher.dashboard"))

    extension = original_name.rsplit(".", 1)[1].lower()

    if extension in IMAGE_EXTENSIONS:
        media_type = "image"
    elif extension in VIDEO_EXTENSIONS:
        media_type = "video"
    else:
        flash("Only JPG, JPEG, PNG, WEBP and MP4 files are allowed.", "error")
        return redirect(url_for("teacher.dashboard"))

    media.stream.seek(0, os.SEEK_END)
    file_size = media.stream.tell()
    media.stream.seek(0)

    if file_size == 0 or file_size > MAX_FILE_SIZE:
        flash("File must be smaller than 25 MB and cannot be empty.", "error")
        return redirect(url_for("teacher.dashboard"))

    os.makedirs(UPLOAD_FOLDER, exist_ok=True)

    filename = (
        f"{uuid.uuid4().hex}.jpg"
        if media_type == "image"
        else f"{uuid.uuid4().hex}.{extension}"
    )
    destination = os.path.join(UPLOAD_FOLDER, filename)
    temporary_source = None

    try:
        if media_type == "image":
            temporary_source = os.path.join(
                UPLOAD_FOLDER,
                f".{uuid.uuid4().hex}.upload"
            )
            media.save(temporary_source)
            prepare_advertisement_image(temporary_source, destination)
            os.remove(temporary_source)
            temporary_source = None
        else:
            media.save(destination)

        create_advertisement(title, filename, media_type)

    except Exception:
        for file_path in (destination, temporary_source):
            if file_path and os.path.exists(file_path):
                os.remove(file_path)

        current_app.logger.exception("Advertisement upload failed")
        flash("Upload failed. Please check the file and try again.", "error")
        return redirect(url_for("teacher.dashboard"))

    flash("Advertisement uploaded successfully.", "success")
    return redirect(url_for("teacher.dashboard"))


@teacher_bp.route("/teacher/advertisements/toggle/<int:ad_id>", methods=["POST"])
@teacher_required
def toggle(ad_id):
    advertisements = get_all_advertisements()
    advertisement = next(
        (item for item in advertisements if item["id"] == ad_id),
        None
    )

    if advertisement:
        set_advertisement_status(ad_id, not advertisement["is_active"])
        flash("Advertisement status updated.", "success")
    else:
        flash("Advertisement not found.", "error")

    return redirect(url_for("teacher.dashboard"))


@teacher_bp.route("/teacher/advertisements/delete/<int:ad_id>", methods=["POST"])
@teacher_required
def delete(ad_id):
    filename = delete_advertisement(ad_id)

    if filename:
        safe_name = os.path.basename(filename)
        file_path = os.path.join(UPLOAD_FOLDER, safe_name)

        if os.path.isfile(file_path):
            os.remove(file_path)

        flash("Advertisement deleted.", "success")
    else:
        flash("Advertisement not found.", "error")

    return redirect(url_for("teacher.dashboard"))


@teacher_bp.route("/api/advertisements")
def advertisement_feed():
    advertisements = get_active_advertisements()

    return jsonify([
        {
            "id": ad["id"],
            "title": ad["title"],
            "media_type": ad["media_type"],
            "url": url_for(
                "static",
                filename="advertisements/" + ad["filename"]
            )
        }
        for ad in advertisements
    ])
