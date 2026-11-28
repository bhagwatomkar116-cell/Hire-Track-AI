from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession, async_sessionmaker
from sqlalchemy.orm import DeclarativeBase

from app.config import settings


def get_engine():
    """Create async engine based on database URL."""
    connect_args = {}
    if "sqlite" in settings.DATABASE_URL:
        connect_args = {"check_same_thread": False}
    elif "postgresql" in settings.DATABASE_URL:
        # For Supabase/PostgreSQL with asyncpg
        connect_args = {"server_settings": {"statement_timeout": "30000"}}

    return create_async_engine(
        settings.DATABASE_URL,
        echo=False,
        connect_args=connect_args,
        pool_pre_ping=True,
        pool_size=5,
        max_overflow=10,
    )


engine = get_engine()

async_session_maker = async_sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)


class Base(DeclarativeBase):
    pass


async def get_db() -> AsyncSession:
    async with async_session_maker() as session:
        yield session


async def init_db():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)