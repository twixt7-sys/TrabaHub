# TrabaHub MVP

Job listings and PESO announcements portal: **React** + **Tailwind** + **Framer Motion** frontend, **FastAPI** + **SQLAlchemy** + **MySQL** backend. Applications are **not** submitted in-app; users contact employers using published instructions.

## Prerequisites

- Node.js 20+ (for the frontend)
- Python 3.11+ and a virtual environment (for the API)
- MySQL 8 (e.g. via WAMP) with user/password that can create `trabahub_db`

## Database

1. Open phpMyAdmin or the MySQL client.
2. Run `database/schema.sql`, then `database/seed.sql` (or import both in order).

## Backend

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env
# Edit .env: set DATABASE_URL, SECRET_KEY, FRONTEND_ORIGIN
uvicorn app.main:app --reload --host 127.0.0.1 --port 8010
```

Use port **8010** if something else (another API) is already using **8000** on your machine. The Vite dev server is configured to proxy API calls to `8010`.

- With SMTP variables empty, password reset codes are **logged to the terminal** (see API logs).
- Health check: `GET http://127.0.0.1:8010/health`

## Frontend

```powershell
cd frontend
npm install
npm run dev
```

The Vite dev server proxies API routes to `http://127.0.0.1:8010` during development. For a production build against another host, set `VITE_API_URL` (see `frontend/.env.example`).

## API summary

| Method | Path | Auth |
|--------|------|------|
| POST | `/register`, `/login`, `/forgot-password`, `/reset-password` | No |
| GET | `/jobs`, `/jobs/{id}`, `/meta/industries`, `/meta/employment-types` | No |
| GET | `/announcements`, `/announcements/{id}`, `/announcements/categories` | No |
| GET, PUT | `/profile` | Bearer JWT |

Default journey: open the app → **Create account** or **Sign in** → **Home** → **Jobs** or **Announcements** → job detail shows employer contact; **Profile** edits saved fields.
