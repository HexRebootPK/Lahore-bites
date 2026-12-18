"""
Database connection for Lahore-Bites.

PostgreSQL stores the menu and the reservation requests.
SQLAlchemy is the library that lets Python talk to that database
without writing raw SQL for every query.
"""

import os
from pathlib import Path

from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, sessionmaker

# Load backend/.env no matter which folder the command was started from.
load_dotenv(Path(__file__).resolve().parent / ".env")

# postgresql+psycopg tells SQLAlchemy to use the psycopg driver.
# Create the empty database once in PostgreSQL: CREATE DATABASE lahore_bites;
DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql+psycopg://postgres:postgres@localhost:5432/lahore_bites",
)

# pool_pre_ping checks the connection before using it, which helps
# after PostgreSQL has been restarted.
engine = create_engine(DATABASE_URL, pool_pre_ping=True)

# SessionLocal() opens one conversation with the database.
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


class Base(DeclarativeBase):
    """Every table class inherits from this so SQLAlchemy can create them."""


def get_db():
    """Give one request a database session, then always close it."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
