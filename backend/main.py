"""
Lahore-Bites API.

Run it from the backend folder:

    python -m venv .venv
    .venv\\Scripts\\activate
    pip install -r requirements.txt
    copy .env.example .env
    uvicorn main:app --reload --port 8000

Then open http://localhost:8000/docs to try the routes in the browser.
The Next.js site runs separately on http://localhost:3000.
"""

import hmac
import os
from contextlib import asynccontextmanager
from datetime import datetime, timedelta, timezone

import jwt
from fastapi import Depends, FastAPI, Header, HTTPException, Query, Request
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import or_
from sqlalchemy.orm import Session

from database import Base, SessionLocal, engine, get_db
from models import (
    LoginAttempt,
    LoginIn,
    MenuItem,
    MenuItemIn,
    MenuItemOut,
    Reservation,
    ReservationIn,
    ReservationOut,
    TokenOut,
)
from seed_data import STARTER_MENU

# These defaults match backend/.env.example so the project runs before you edit .env.
# Change them before anyone else can reach this server.
SECRET_KEY = os.getenv("SECRET_KEY", "change-this-to-a-long-random-string")
ADMIN_USERNAME = os.getenv("ADMIN_USERNAME", "admin")
ADMIN_PASSWORD = os.getenv("ADMIN_PASSWORD", "lahorebites")


def seed_menu_if_empty() -> None:
    """Insert the starter dishes only when the menu table has no rows."""
    db = SessionLocal()
    try:
        if db.query(MenuItem).count() > 0:
            return
        for dish in STARTER_MENU:
            db.add(MenuItem(**dish))
        db.commit()
    finally:
        db.close()


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Create tables if they do not exist yet, then fill an empty menu.
    Base.metadata.create_all(bind=engine)
    seed_menu_if_empty()
    yield


app = FastAPI(
    title="Lahore-Bites API",
    description="Menu and table reservations for the Lahore-Bites website.",
    version="1.0.0",
    lifespan=lifespan,
)

# The Next.js app runs on a different port, so the browser would block
# its requests unless we allow that origin here.
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_methods=["*"],
    allow_headers=["*"],
)


def require_admin(authorization: str | None = Header(default=None)) -> str:
    """
    Read the login token the website sends as:
        Authorization: Bearer <token>
    Public routes do not call this. Admin routes do.
    """
    if not authorization or not authorization.lower().startswith("bearer "):
        raise HTTPException(status_code=401, detail="Login required")

    token = authorization.split(" ", 1)[1]
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Login expired. Please sign in again.")

    return str(payload.get("sub", ""))


def get_dish_or_404(db: Session, item_id: int) -> MenuItem:
    dish = db.get(MenuItem, item_id)
    if dish is None:
        raise HTTPException(status_code=404, detail="Dish not found")
    return dish


@app.get("/api/health")
def health():
    return {"ok": True, "restaurant": "Lahore-Bites"}


@app.post("/api/auth/login", response_model=TokenOut)
def login(
    body: LoginIn,
    request: Request,
    db: Session = Depends(get_db),
):
    # compare_digest avoids a tiny timing leak when checking the password.
    username_ok = hmac.compare_digest(body.username, ADMIN_USERNAME)
    password_ok = hmac.compare_digest(body.password, ADMIN_PASSWORD)

    forwarded_for = request.headers.get("x-forwarded-for")
    client_ip = forwarded_for.split(",", 1)[0].strip() if forwarded_for else ""
    if not client_ip:
        client_ip = request.client.host if request.client else "unknown"

    if password_ok:
        db.query(LoginAttempt).filter(LoginAttempt.ip == client_ip).delete(
            synchronize_session=False
        )
        db.commit()
    else:
        now = datetime.now(timezone.utc)
        cutoff = now - timedelta(minutes=15)
        db.query(LoginAttempt).filter(
            LoginAttempt.ip == client_ip,
            LoginAttempt.attempted_at < cutoff,
        ).delete(synchronize_session=False)
        recent_attempts = (
            db.query(LoginAttempt)
            .filter(
                LoginAttempt.ip == client_ip,
                LoginAttempt.attempted_at >= cutoff,
            )
            .count()
        )
        db.add(LoginAttempt(ip=client_ip, attempted_at=now))
        db.commit()
        if recent_attempts + 1 >= 5:
            raise HTTPException(status_code=429, detail="Too many login attempts")

    if not (username_ok and password_ok):
        raise HTTPException(status_code=401, detail="Wrong username or password")

    token = jwt.encode(
        {
            "sub": body.username,
            "exp": datetime.now(timezone.utc) + timedelta(hours=12),
        },
        SECRET_KEY,
        algorithm="HS256",
    )
    return {"token": token}


@app.get("/api/menu", response_model=list[MenuItemOut])
def list_menu(
    category: str | None = Query(default=None),
    q: str | None = Query(default=None, description="Search name or description"),
    db: Session = Depends(get_db),
):
    """
    Public menu. The website also filters in the browser for instant search.
    You can try the same filters here: /api/menu?category=BBQ&q=tikka
    """
    query = db.query(MenuItem)
    if category and category != "All":
        query = query.filter(MenuItem.category == category)
    if q:
        needle = f"%{q.strip().lower()}%"
        query = query.filter(
            or_(
                MenuItem.name.ilike(needle),
                MenuItem.name_urdu.ilike(needle),
                MenuItem.description.ilike(needle),
            )
        )
    return query.order_by(MenuItem.id).all()


@app.post("/api/menu", response_model=MenuItemOut, status_code=201)
def create_menu_item(
    body: MenuItemIn,
    db: Session = Depends(get_db),
    _: str = Depends(require_admin),
):
    dish = MenuItem(**body.model_dump())
    db.add(dish)
    db.commit()
    db.refresh(dish)
    return dish


@app.put("/api/menu/{item_id}", response_model=MenuItemOut)
def update_menu_item(
    item_id: int,
    body: MenuItemIn,
    db: Session = Depends(get_db),
    _: str = Depends(require_admin),
):
    # The form sends the whole dish, not only the field that changed.
    dish = get_dish_or_404(db, item_id)
    for field, value in body.model_dump().items():
        setattr(dish, field, value)
    db.commit()
    db.refresh(dish)
    return dish


@app.delete("/api/menu/{item_id}", status_code=204)
def delete_menu_item(
    item_id: int,
    db: Session = Depends(get_db),
    _: str = Depends(require_admin),
):
    dish = get_dish_or_404(db, item_id)
    db.delete(dish)
    db.commit()


@app.post("/api/reservations", response_model=ReservationOut, status_code=201)
def create_reservation(body: ReservationIn, db: Session = Depends(get_db)):
    """Anyone can request a table. Only a logged-in admin can read the list."""
    booking = Reservation(**body.model_dump())
    db.add(booking)
    db.commit()
    db.refresh(booking)
    return booking


@app.get("/api/reservations", response_model=list[ReservationOut])
def list_reservations(
    db: Session = Depends(get_db),
    _: str = Depends(require_admin),
):
    return db.query(Reservation).order_by(Reservation.created_at.desc()).all()
