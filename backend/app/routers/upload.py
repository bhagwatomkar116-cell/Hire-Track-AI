"""File upload router with Supabase integration."""
from fastapi import APIRouter, UploadFile, File, HTTPException, Depends, status
from fastapi.responses import JSONResponse
from typing import List
import uuid

from app.config import settings
from app.services.supabase_client import supabase_client

router = APIRouter(prefix="/api/v1/upload", tags=["upload"])

ALLOWED_TYPES = set(settings.ALLOWED_FILE_TYPES.split(","))
MAX_FILE_SIZE = settings.MAX_FILE_SIZE_MB * 1024 * 1024  # Convert to bytes


def validate_file(file: UploadFile) -> None:
    """Validate uploaded file."""
    if file.content_type not in ALLOWED_TYPES:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"File type not allowed. Allowed: {ALLOWED_TYPES}"
        )


@router.post("/resume", response_model=dict)
async def upload_resume(file: UploadFile = File(...)):
    """
    Upload a resume PDF file to Supabase storage.
    Returns the file URL and metadata.
    """
    if not supabase_client.is_configured:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="File storage not configured. Please set SUPABASE_URL and SUPABASE_KEY."
        )

    # Validate file type
    validate_file(file)

    # Read file content
    content = await file.read()

    # Validate file size
    if len(content) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail=f"File too large. Maximum size: {settings.MAX_FILE_SIZE_MB}MB"
        )

    if len(content) == 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Empty file not allowed"
        )

    # Generate unique file path
    file_id = str(uuid.uuid4())
    file_ext = file.filename.split(".")[-1] if "." in file.filename else "pdf"
    file_path = f"resumes/{file_id}.{file_ext}"

    try:
        # Upload to Supabase
        supabase_client.upload_file("resumes", file_path, content, file.content_type)

        # Get public URL
        public_url = supabase_client.get_public_url("resumes", file_path)

        return {
            "success": True,
            "file_id": file_id,
            "filename": file.filename,
            "url": public_url,
            "size_bytes": len(content),
            "content_type": file.content_type,
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Upload failed: {str(e)}"
        )


@router.post("/job-description", response_model=dict)
async def upload_job_description(file: UploadFile = File(...)):
    """
    Upload a job description PDF file to Supabase storage.
    """
    if not supabase_client.is_configured:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="File storage not configured. Please set SUPABASE_URL and SUPABASE_KEY."
        )

    validate_file(file)
    content = await file.read()

    if len(content) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail=f"File too large. Maximum size: {settings.MAX_FILE_SIZE_MB}MB"
        )

    if len(content) == 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Empty file not allowed"
        )

    file_id = str(uuid.uuid4())
    file_ext = file.filename.split(".")[-1] if "." in file.filename else "pdf"
    file_path = f"job-descriptions/{file_id}.{file_ext}"

    try:
        supabase_client.upload_file("job-descriptions", file_path, content, file.content_type)
        public_url = supabase_client.get_public_url("job-descriptions", file_path)

        return {
            "success": True,
            "file_id": file_id,
            "filename": file.filename,
            "url": public_url,
            "size_bytes": len(content),
            "content_type": file.content_type,
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Upload failed: {str(e)}"
        )


@router.delete("/{bucket}/{file_id}", response_model=dict)
async def delete_file(bucket: str, file_id: str):
    """Delete a file from Supabase storage."""
    if not supabase_client.is_configured:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="File storage not configured"
        )

    allowed_buckets = ["resumes", "job-descriptions"]
    if bucket not in allowed_buckets:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid bucket. Allowed: {allowed_buckets}"
        )

    try:
        # We need the full path, not just file_id
        # For simplicity, list files and find matching one
        files = supabase_client.list_files(bucket)
        file_path = None
        for f in files:
            if f["name"].startswith(file_id):
                file_path = f["name"]
                break

        if not file_path:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="File not found"
            )

        supabase_client.delete_file(bucket, file_path)

        return {"success": True, "message": "File deleted successfully"}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Delete failed: {str(e)}"
        )