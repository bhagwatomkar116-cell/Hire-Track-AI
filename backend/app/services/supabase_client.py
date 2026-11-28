"""Supabase client for storage and auth integration."""
from typing import Optional
from supabase import create_client, Client
from app.config import settings


class SupabaseClient:
    """Wrapper for Supabase client with storage and auth methods."""

    def __init__(self):
        self.client: Optional[Client] = None
        self._initialize()

    def _initialize(self):
        """Initialize Supabase client if credentials are available."""
        if settings.SUPABASE_URL and settings.SUPABASE_KEY:
            self.client = create_client(settings.SUPABASE_URL, settings.SUPABASE_KEY)

    @property
    def is_configured(self) -> bool:
        return self.client is not None

    def upload_file(self, bucket: str, path: str, file_content: bytes, content_type: str) -> dict:
        """Upload a file to Supabase storage."""
        if not self.is_configured:
            raise RuntimeError("Supabase not configured")

        response = self.client.storage.from_(bucket).upload(
            path=path,
            file=file_content,
            file_options={"content-type": content_type, "upsert": "true"}
        )
        return response

    def get_public_url(self, bucket: str, path: str) -> str:
        """Get public URL for a file."""
        if not self.is_configured:
            raise RuntimeError("Supabase not configured")

        response = self.client.storage.from_(bucket).get_public_url(path)
        return response

    def delete_file(self, bucket: str, path: str) -> dict:
        """Delete a file from Supabase storage."""
        if not self.is_configured:
            raise RuntimeError("Supabase not configured")

        return self.client.storage.from_(bucket).remove([path])

    def list_files(self, bucket: str, path: str = "") -> list:
        """List files in a bucket."""
        if not self.is_configured:
            raise RuntimeError("Supabase not configured")

        return self.client.storage.from_(bucket).list(path)


supabase_client = SupabaseClient()