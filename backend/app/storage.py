import os
import re
import uuid
from typing import Optional
import boto3
from botocore.config import Config
from botocore.exceptions import BotoCoreError, ClientError

STORAGE_ENDPOINT = os.getenv("NEON_STORAGE_ENDPOINT", "").strip()
STORAGE_REGION = os.getenv("NEON_STORAGE_REGION", "us-east-1").strip()
STORAGE_BUCKET = os.getenv("NEON_STORAGE_BUCKET", "").strip()
STORAGE_ACCESS_KEY_ID = os.getenv("NEON_STORAGE_ACCESS_KEY_ID", "").strip()
STORAGE_SECRET_ACCESS_KEY = os.getenv("NEON_STORAGE_SECRET_ACCESS_KEY", "").strip()

PUT_URL_EXPIRY_SECONDS = 300      # 5 minutes for direct upload
GET_URL_EXPIRY_SECONDS = 600      # 10 minutes for viewing PDF

_s3_client = None


def is_storage_configured() -> bool:
    return all([
        STORAGE_ENDPOINT,
        STORAGE_REGION,
        STORAGE_BUCKET,
        STORAGE_ACCESS_KEY_ID,
        STORAGE_SECRET_ACCESS_KEY,
    ])


def get_s3_client():
    global _s3_client
    if not is_storage_configured():
        raise RuntimeError(
            "Neon Object Storage environment variables are incomplete. "
            "Set NEON_STORAGE_ENDPOINT, NEON_STORAGE_REGION, NEON_STORAGE_BUCKET, "
            "NEON_STORAGE_ACCESS_KEY_ID, and NEON_STORAGE_SECRET_ACCESS_KEY."
        )

    if _s3_client is None:
        _s3_client = boto3.client(
            "s3",
            endpoint_url=STORAGE_ENDPOINT,
            region_name=STORAGE_REGION,
            aws_access_key_id=STORAGE_ACCESS_KEY_ID,
            aws_secret_access_key=STORAGE_SECRET_ACCESS_KEY,
            config=Config(
                signature_version="s3v4",
                s3={"addressing_style": "path"},
            ),
        )
    return _s3_client


def sanitize_filename(file_name: str) -> str:
    base_name = os.path.basename(file_name.strip())
    cleaned = re.sub(r"[^A-Za-z0-9._-]", "_", base_name)
    cleaned = cleaned.strip("._") or "document.pdf"
    if not cleaned.lower().endswith(".pdf"):
        cleaned = f"{cleaned}.pdf"
    return cleaned[:120]


def build_property_doc_key(property_id: int, file_name: str) -> str:
    safe_name = sanitize_filename(file_name)
    return f"properties/{property_id}/{uuid.uuid4().hex}_{safe_name}"


def create_presigned_put_url(
    storage_key: str,
    content_type: str = "application/pdf",
    expires_in: int = PUT_URL_EXPIRY_SECONDS,
) -> str:
    client = get_s3_client()
    return client.generate_presigned_url(
        ClientMethod="put_object",
        Params={
            "Bucket": STORAGE_BUCKET,
            "Key": storage_key,
            "ContentType": content_type,
        },
        ExpiresIn=expires_in,
    )


def create_presigned_get_url(
    storage_key: str,
    file_name: str,
    expires_in: int = GET_URL_EXPIRY_SECONDS,
) -> str:
    client = get_s3_client()
    safe_name = sanitize_filename(file_name)
    return client.generate_presigned_url(
        ClientMethod="get_object",
        Params={
            "Bucket": STORAGE_BUCKET,
            "Key": storage_key,
            "ResponseContentDisposition": f'inline; filename="{safe_name}"',
            "ResponseContentType": "application/pdf",
        },
        ExpiresIn=expires_in,
    )


def head_object_exists(storage_key: str) -> Optional[int]:
    """Returns object size in bytes if present in Neon Object Storage, else None."""
    client = get_s3_client()
    try:
        response = client.head_object(Bucket=STORAGE_BUCKET, Key=storage_key)
        return response.get("ContentLength")
    except (ClientError, BotoCoreError):
        return None