# HireTrack AI

> **Helping early-career candidates discover fitting opportunities, understand skill gaps, and prioritize their growth.**

---

## What It Does

HireTrack AI matches your skill profile against real job listings and shows you exactly:

- **Which roles** fit you today (ranked match score)
- **Which skills** you're missing for your target role (gap analysis)
- **What to learn next** (ranked by impact across your top jobs)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 · TypeScript · Vite |
| Backend | Python 3.12 · FastAPI |
| Database | SQLite (WAL mode) |
| Auth | JWT (python-jose) · bcrypt |
| AI (v2) | Google Gemini API |

---

## Project Structure

```
saturdayproject/
├── backend/        # FastAPI app, ORM models, services, tests
├── frontend/       # React + Vite app
├── PRD.md          # Product requirements
├── ARCHITECTURE.md # System design & technology choices
├── AGENTS.md       # Agent coding guidelines & workflow
├── PROGRESS.md     # Milestone tracker & daily log
└── README.md       # This file
```

---

## Quickstart

### Prerequisites
- Python 3.12+
- Node.js 20+
- Git

### Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env             # Edit SECRET_KEY and DATABASE_URL
alembic upgrade head             # Create DB schema
uvicorn app.main:app --reload
```

API docs available at [http://localhost:8000/docs](http://localhost:8000/docs).

### Frontend

```bash
cd frontend
npm install
npm run dev
```

App available at [http://localhost:5173](http://localhost:5173).

### Tests

```bash
# Backend
cd backend
pytest --cov=app --cov-report=term-missing

# Frontend
cd frontend
npm run test
```

---

## Environment Variables

Create `backend/.env` from `backend/.env.example`. **Never commit `.env`.**

| Variable | Description |
|---|---|
| `SECRET_KEY` | Random string for JWT signing (≥ 32 chars) |
| `DATABASE_URL` | SQLite path, e.g. `sqlite+aiosqlite:///./hiretrack.db` |
| `GEMINI_API_KEY` | Google Gemini API key (v2 only; optional in v1) |
| `CORS_ORIGINS` | Comma-separated allowed origins |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | Default `15` |
| `REFRESH_TOKEN_EXPIRE_DAYS` | Default `7` |

---

## Milestones

| Milestone | Description | Status |
|---|---|---|
| M1 | Foundation — scaffold, DB, auth | ⬜ |
| M2 | Skill Profile — CRUD + taxonomy | ⬜ |
| M3 | Job Feed — seed data, filters | ⬜ |
| M4 | Matching Engine — deterministic | ⬜ |
| M5 | Gap Analysis — per-job report | ⬜ |
| M6 | Frontend MVP | ⬜ |
| M7 | Gemini Integration (v2) | ⬜ |

See [PROGRESS.md](./PROGRESS.md) for the live tracker.

---

## Contributing

Follow the workflow in [AGENTS.md](./AGENTS.md):

1. Plan the smallest unit of work.
2. Implement core logic.
3. Write tests first (or alongside).
4. Post a concise report.

---

## Security

- Passwords are bcrypt-hashed (cost 12).
- JWTs are short-lived (15 min access / 7 day refresh).
- All secrets are environment variables — see `.env.example`.
- SQLite WAL mode; parameterized queries only.

Report security issues privately before opening a public issue.

---

## License

MIT

# Hire-Track-AI
