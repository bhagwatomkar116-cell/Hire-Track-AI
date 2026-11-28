from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.database import init_db
from app.routers import matching, upload


def create_app() -> FastAPI:
    app = FastAPI(
        title="HireTrack AI",
        version="1.0.0",
        description="Deterministic skill matching for early-career candidates"
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.CORS_ORIGINS.split(","),
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    app.include_router(matching.router)
    app.include_router(upload.router)

    @app.on_event("startup")
    async def startup():
        await init_db()

    return app


app = create_app()