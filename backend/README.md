# Laptop Guru API

Independent FastAPI service for the Next.js site. It uses PostgreSQL, stores
accounts/enquiries/feedback, and exposes the shop chat and public information
API. Customer passwords are scrypt-hashed; customer sessions use HttpOnly
cookies. Owner submissions are available only through the authenticated owner
endpoint and `/owner` dashboard.

## Setup

From this directory, create `.env` from `.env.example` and set:

- `DATABASE_URL` to the PostgreSQL connection URL
- `ADMIN_USERNAME` and a unique `ADMIN_PASSWORD` (at least 16 characters)
- `FRONTEND_ORIGINS` to the exact website origins

Create the `laptopguru` database in PostgreSQL. The API creates its tables on
startup. Never commit `.env` or production credentials.

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
uvicorn app.main:app --reload --port 8000
```

API docs: `http://localhost:8000/docs`

## Endpoints

- `GET /api/health`, `/api/services`, `/api/faqs`, `/api/prices`
- `POST /api/chat`
- `POST /api/auth/register`, `/api/auth/login`, `/api/auth/logout`
- `GET /api/auth/me`
- `POST /api/enquiries`, `/api/feedback`
- `GET /api/admin/submissions` (HTTP Basic owner authentication)

## Tests

```powershell
python -m unittest discover -s tests -v
```
