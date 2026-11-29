import os
import uuid
import tempfile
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
    get_advertisement,
    set_advertisement_status,
    delete_advertisement
)

from cloudinary_service import (
    upload_advertisement,
    delete_cloudinary_asset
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

    temporary_source = None
    prepared_file = None
    cloudinary_asset = None

    try:
        suffix = ".jpg" if media_type == "image" else ".mp4"

        with tempfile.NamedTemporaryFile(
            suffix=suffix,
            delete=False
        ) as temporary:
            temporary_source = temporary.name
            media.save(temporary_source)

        upload_path = temporary_source

        if media_type == "image":
            with tempfile.NamedTemporaryFile(
                suffix=".jpg",
                delete=False
            ) as prepared:
                prepared_file = prepared.name

            prepare_advertisement_image(
                temporary_source,
                prepared_file
            )
            upload_path = prepared_file

        cloudinary_asset = upload_advertisement(
            upload_path,
            media_type
        )

        create_advertisement(
            title=title,
            url=cloudinary_asset["url"],
            media_type=media_type,
            public_id=cloudinary_asset["public_id"],
            resource_type=cloudinary_asset["resource_type"]
        )

    except Exception:
        current_app.logger.exception("Advertisement upload failed")

        if cloudinary_asset:
            try:
                delete_cloudinary_asset(
                    cloudinary_asset["public_id"],
                    cloudinary_asset["resource_type"]
                )
            except Exception:
                current_app.logger.exception(
                    "Cloudinary cleanup failed after advertisement upload error"
                )

        flash("Upload failed. Please check the file and try again.", "error")
        return redirect(url_for("teacher.dashboard"))

    finally:
        for file_path in (temporary_source, prepared_file):
            if file_path and os.path.exists(file_path):
                os.remove(file_path)

    flash("Advertisement uploaded successfully.", "success")
    return redirect(url_for("teacher.dashboard"))


@teacher_bp.route("/teacher/advertisements/toggle/<ad_id>", methods=["POST"])
@teacher_required
def toggle(ad_id):
    advertisement = get_advertisement(ad_id)

    if not advertisement:
        flash("Advertisement not found.", "error")
        return redirect(url_for("teacher.dashboard"))

    updated = set_advertisement_status(
        ad_id,
        not advertisement.get("is_active", True)
    )

    if updated:
        flash("Advertisement status updated.", "success")
    else:
        flash("Advertisement status could not be updated.", "error")

    return redirect(url_for("teacher.dashboard"))


@teacher_bp.route("/teacher/advertisements/delete/<ad_id>", methods=["POST"])
@teacher_required
def delete(ad_id):
    advertisement = get_advertisement(ad_id)

    if not advertisement:
        flash("Advertisement not found.", "error")
        return redirect(url_for("teacher.dashboard"))

    public_id = advertisement.get("public_id")
    resource_type = advertisement.get("resource_type")

    try:
        if public_id and resource_type:
            result = delete_cloudinary_asset(public_id, resource_type)

            if result.get("result") not in ("ok", "not found"):
                raise RuntimeError("Cloudinary did not confirm asset deletion.")

        deleted = delete_advertisement(ad_id)

        if deleted:
            flash("Advertisement deleted.", "success")
        else:
            flash("Advertisement record could not be deleted.", "error")

    except Exception:
        current_app.logger.exception("Advertisement deletion failed")
        flash("Unable to delete advertisement. Please try again.", "error")

    return redirect(url_for("teacher.dashboard"))


@teacher_bp.route("/api/advertisements")
def advertisement_feed():
    advertisements = get_active_advertisements()

    return jsonify([
        {
            "id": ad["id"],
            "title": ad["title"],
            "media_type": ad["media_type"],
            "url": ad["url"]
        }
        for ad in advertisements
    ])


# ---------- FIRESTORE TEACHER ACTIVITY MANAGEMENT ----------

from models.activity import (
    create_activity,
    get_all_activities,
    update_activity,
    delete_activity
)


@teacher_bp.route("/teacher/activities", methods=["GET"])
@teacher_required
def activity_manager():
    return render_template(
        "teacher/activities.html",
        teacher_name=session.get("teacher_name", "Teacher"),
        activities=get_all_activities()
    )


@teacher_bp.route("/teacher/activities/create", methods=["POST"])
@teacher_required
def activity_create():
    try:
        create_activity(
            title=request.form.get("title", ""),
            category=request.form.get("category", ""),
            description=request.form.get("description", ""),
            difficulty=request.form.get("difficulty", 1)
        )
        flash("Activity created successfully.", "success")
    except (ValueError, TypeError) as error:
        flash(str(error), "error")
    except Exception:
        current_app.logger.exception("Activity creation failed")
        flash("Unable to create activity. Please try again.", "error")

    return redirect(url_for("teacher.activity_manager"))


@teacher_bp.route(
    "/teacher/activities/update/<activity_id>",
    methods=["POST"]
)
@teacher_required
def activity_update(activity_id):
    try:
        updated = update_activity(
            activity_id=activity_id,
            title=request.form.get("title", ""),
            category=request.form.get("category", ""),
            description=request.form.get("description", ""),
            difficulty=request.form.get("difficulty", 1)
        )

        if updated:
            flash("Activity updated successfully.", "success")
        else:
            flash("Activity not found.", "error")

    except (ValueError, TypeError) as error:
        flash(str(error), "error")
    except Exception:
        current_app.logger.exception("Activity update failed")
        flash("Unable to update activity. Please try again.", "error")

    return redirect(url_for("teacher.activity_manager"))


@teacher_bp.route(
    "/teacher/activities/delete/<activity_id>",
    methods=["POST"]
)
@teacher_required
def activity_delete(activity_id):
    try:
        deleted = delete_activity(activity_id)

        if deleted:
            flash("Activity deleted successfully.", "success")
        else:
            flash("Activity not found.", "error")

    except Exception:
        current_app.logger.exception("Activity deletion failed")
        flash("Unable to delete activity. Please try again.", "error")

    return redirect(url_for("teacher.activity_manager"))
