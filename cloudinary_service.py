import os

import cloudinary
import cloudinary.api
import cloudinary.uploader
from dotenv import load_dotenv

load_dotenv()


def configure_cloudinary():
    cloud_name = os.getenv("CLOUDINARY_CLOUD_NAME")
    api_key = os.getenv("CLOUDINARY_API_KEY")
    api_secret = os.getenv("CLOUDINARY_API_SECRET")

    if not all([cloud_name, api_key, api_secret]):
        raise RuntimeError("Cloudinary environment variables are missing.")

    cloudinary.config(
        cloud_name=cloud_name,
        api_key=api_key,
        api_secret=api_secret,
        secure=True
    )


def upload_advertisement(file_path, media_type):
    configure_cloudinary()

    resource_type = "video" if media_type == "video" else "image"

    result = cloudinary.uploader.upload(
        file_path,
        folder="educare/advertisements",
        resource_type=resource_type
    )

    return {
        "url": result["secure_url"],
        "public_id": result["public_id"],
        "resource_type": resource_type
    }


def delete_cloudinary_asset(public_id, resource_type):
    configure_cloudinary()

    return cloudinary.uploader.destroy(
        public_id,
        resource_type=resource_type,
        invalidate=True
    )
