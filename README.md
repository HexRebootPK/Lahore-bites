# Lahore-Bites

Restaurant site for Lahore-Bites in Gulberg, Lahore.

- `frontend` is the Next.js website (what customers see).
- `backend` is the FastAPI server (menu and reservations in PostgreSQL).

The website still shows a starter menu if the API is switched off. Reservations and the admin desk need the API and a database.

## 1. Database

Install PostgreSQL, then create an empty database:

```sql
CREATE DATABASE lahore_bites;
```

If your username or password is not `postgres` / `postgres`, change `DATABASE_URL` in `backend/.env`.

## 2. Backend

From the `backend` folder:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env
uvicorn main:app --reload --port 8000
```

Open http://localhost:8000/docs to try the API.

The first start creates the tables and inserts the starter menu. Admin login (change this in `.env` before sharing the server):

- username: `admin`
- password: `lahorebites`

## 3. Frontend

From the `frontend` folder:

```powershell
npm install
npm run dev
```

Open http://localhost:3000.

Admin desk: http://localhost:3000/admin

## What talks to what

- Menu page loads `GET /api/menu`. Search and category filters also run in the browser.
- Reserve page sends `POST /api/reservations`.
- Admin login sends `POST /api/auth/login` and stores a token in the browser.
- Add, edit, and delete dishes, and the reservation list, send that token.
