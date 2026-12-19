"""
Two kinds of models live in this file:

1. MenuItem and Reservation are database tables (SQLAlchemy).
2. Classes ending in In or Out describe JSON the API accepts and returns (Pydantic).
"""

from datetime import datetime, timezone

from pydantic import BaseModel, ConfigDict, Field, field_validator
from sqlalchemy import Boolean, DateTime, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from database import Base

CATEGORIES = ["BBQ", "Karahi", "Biryani", "Fast Food", "Desserts"]


class MenuItem(Base):
    """One row in the menu_items table."""

    __tablename__ = "menu_items"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    name: Mapped[str] = mapped_column(String(120))
    name_urdu: Mapped[str] = mapped_column(String(120), default="")
    description: Mapped[str] = mapped_column(Text, default="")
    price: Mapped[int] = mapped_column(Integer)  # whole rupees, for example 890
    category: Mapped[str] = mapped_column(String(40))
    image_url: Mapped[str] = mapped_column(String(500), default="")
    is_veg: Mapped[bool] = mapped_column(Boolean, default=False)
    is_spicy: Mapped[bool] = mapped_column(Boolean, default=False)
    is_popular: Mapped[bool] = mapped_column(Boolean, default=False)


class Reservation(Base):
    """One table-booking request."""

    __tablename__ = "reservations"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    name: Mapped[str] = mapped_column(String(80))
    phone: Mapped[str] = mapped_column(String(20))
    date: Mapped[str] = mapped_column(String(10))  # stored as YYYY-MM-DD
    time: Mapped[str] = mapped_column(String(5))  # stored as HH:MM
    guests: Mapped[int] = mapped_column(Integer)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
    )


class LoginAttempt(Base):
    """One failed admin password attempt from an IP address."""

    __tablename__ = "login_attempts"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    ip: Mapped[str] = mapped_column(String(255), index=True)
    attempted_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
    )


class MenuItemIn(BaseModel):
    """JSON body for adding or editing a dish. The id is assigned by the database."""

    name: str = Field(min_length=2, max_length=120)
    name_urdu: str = ""
    description: str = ""
    price: int = Field(gt=0, le=100000)
    category: str
    image_url: str = ""
    is_veg: bool = False
    is_spicy: bool = False
    is_popular: bool = False

    @field_validator("category")
    @classmethod
    def known_category(cls, value: str) -> str:
        if value not in CATEGORIES:
            raise ValueError("Choose BBQ, Karahi, Biryani, Fast Food, or Desserts")
        return value


class MenuItemOut(MenuItemIn):
    """A dish sent back to the website, including its id."""

    # from_attributes lets Pydantic read a SQLAlchemy row directly.
    model_config = ConfigDict(from_attributes=True)
    id: int


class ReservationIn(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    phone: str = Field(min_length=7, max_length=20)
    date: str = Field(min_length=10, max_length=10)
    time: str = Field(min_length=4, max_length=5)
    guests: int = Field(ge=1, le=20)

    @field_validator("phone")
    @classmethod
    def phone_has_enough_digits(cls, value: str) -> str:
        digits = "".join(character for character in value if character.isdigit())
        if len(digits) < 10:
            raise ValueError("Enter a valid phone number")
        return value.strip()


class ReservationOut(ReservationIn):
    model_config = ConfigDict(from_attributes=True)
    id: int
    created_at: datetime


class LoginIn(BaseModel):
    username: str
    password: str


class TokenOut(BaseModel):
    token: str
