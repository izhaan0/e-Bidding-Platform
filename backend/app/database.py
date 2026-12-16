
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
import os
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

# Get database URL from environment variable
DATABASE_URL = os.getenv("DATABASE_URL")

# Check if DATABASE_URL is set
if not DATABASE_URL:
    raise ValueError("DATABASE_URL environment variable is not set. Please check your .env file")

# For development/testing - SQLite (default if PostgreSQL not configured)
if "postgresql" not in DATABASE_URL and "sqlite" not in DATABASE_URL:
    # Default to SQLite for development
    DATABASE_URL = "sqlite:///./waqf.db"
    print("⚠️ Using SQLite database (development mode)")

# Configure engine based on database type
if "postgresql" in DATABASE_URL:
    # PostgreSQL with connection pooling for production
    engine = create_engine(
        DATABASE_URL,
        pool_size=20,           # Max connections in pool
        max_overflow=10,        # Extra connections if pool is full
        pool_pre_ping=True,     # Check connection before using
        pool_recycle=3600,      # Recycle connections every hour
        echo=False              # Set to True for SQL debugging
    )
else:
    # SQLite (development only)
    engine = create_engine(
        DATABASE_URL,
        connect_args={"check_same_thread": False} if "sqlite" in DATABASE_URL else {},
        echo=False
    )

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

# Dependency to get database session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()