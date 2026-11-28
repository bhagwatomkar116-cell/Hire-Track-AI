# HireTrack AI — Architecture Document

## 1. System Overview

```
┌─────────────────────────────────────────────────────────┐
│                      Browser (React)                     │
│          Vite dev server  /  Static build (nginx)        │
└───────────────────────────┬─────────────────────────────┘
                            │ HTTPS / REST (JSON)
┌───────────────────────────▼─────────────────────────────┐
│                    FastAPI (Python)                       │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌────────┐  │
│  │   Auth   │  │  Skills  │  │   Jobs   │  │  Gap   │  │
│  │  Router  │  │  Router  │  │  Router  │  │ Router │  │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └───┬────┘  │
│       └─────────────┴─────────────┴─────────────┘       │
│                     Service Layer                         │
│       ┌─────────────────────────────────────┐            │
│       │          Matching Engine            │            │
│       │  (deterministic v1 / Gemini v2)     │            │
│       └──────────────────┬──────────────────┘            │
│                          │                               │
│       ┌──────────────────▼──────────────────┐            │
│       │         SQLAlchemy ORM               │            │
│       └──────────────────┬──────────────────┘            │
└──────────────────────────┼──────────────────────────────┘
                           │
              ┌────────────▼────────────┐
              │     SQLite (WAL mode)    │
              │  hiretrack.db            │
              └─────────────────────────┘
```

---

## 2. Technology Choices & Justifications

| Layer | Technology | Justification |
|---|---|---|
| **Frontend** | React 18 + TypeScript | Type safety, component reuse, large ecosystem |
| **Build tool** | Vite | Sub-second HMR; native ESM; faster cold starts than CRA/webpack |
| **Backend** | Python 3.12 + FastAPI | Async support, auto-generated OpenAPI docs, Pydantic validation |
| **ORM** | SQLAlchemy 2.0 (async) | Database-agnostic; easy migration to PostgreSQL later |
| **Database** | SQLite (WAL mode) | Zero-ops; sufficient for ≤ 10 k users; single binary; easy CI |
| **Auth** | python-jose + passlib | Standard JWT; bcrypt hashing |
| **Testing (BE)** | pytest + httpx | Async test client; fixture isolation |
| **Testing (FE)** | Vitest + Testing Library | Vite-native; fast; same config as app |
| **AI (v2)** | Google Gemini API | Native Python SDK; multimodal; cost-efficient for text tasks |

---

## 3. Directory Structure

```
saturdayproject/
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI app factory
│   │   ├── config.py            # Settings (pydantic-settings, reads .env)
│   │   ├── database.py          # SQLAlchemy engine + session
│   │   ├── models/              # ORM models
│   │   │   ├── user.py
│   │   │   ├── skill.py
│   │   │   ├── job.py
│   │   │   └── gap.py
│   │   ├── schemas/             # Pydantic request/response schemas
│   │   ├── routers/             # FastAPI routers (auth, skills, jobs, gap)
│   │   ├── services/            # Business logic
│   │   │   ├── matching.py      # Deterministic match score
│   │   │   └── gap_analysis.py
│   │   └── seed/                # Static job data JSON
│   ├── tests/
│   │   ├── conftest.py
│   │   ├── test_auth.py
│   │   ├── test_skills.py
│   │   ├── test_jobs.py
│   │   └── test_matching.py
│   ├── alembic/                 # DB migrations
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── api/                 # Typed API client (fetch wrappers)
│   │   ├── components/          # Shared UI components
│   │   ├── pages/               # Route-level page components
│   │   │   ├── Login.tsx
│   │   │   ├── Register.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   ├── JobFeed.tsx
│   │   │   └── GapReport.tsx
│   │   ├── store/               # Zustand or React Context state
│   │   ├── types/               # Shared TypeScript interfaces
│   │   └── main.tsx
│   ├── index.html
│   ├── vite.config.ts
│   ├── tsconfig.json
│   └── package.json
├── PRD.md
├── ARCHITECTURE.md
├── AGENTS.md
├── PROGRESS.md
├── README.md
└── .gitignore
```

---

## 4. Data Models

### Users
| Column | Type | Notes |
|---|---|---|
| id | INTEGER PK | Auto-increment |
| email | TEXT UNIQUE | Lowercased on insert |
| hashed_password | TEXT | bcrypt, cost 12 |
| full_name | TEXT | |
| target_role | TEXT | Optional |
| created_at | DATETIME | UTC |

### Skills
| Column | Type | Notes |
|---|---|---|
| id | INTEGER PK | |
| user_id | INTEGER FK | → users.id |
| name | TEXT | Normalized via taxonomy |
| proficiency | TEXT | beginner / intermediate / advanced |
| status | TEXT | active / in_progress / learned |

### Jobs
| Column | Type | Notes |
|---|---|---|
| id | INTEGER PK | |
| title | TEXT | |
| company | TEXT | |
| location | TEXT | |
| description | TEXT | |
| required_skills | JSON | List of skill name strings |
| posted_at | DATE | |

### SkillSnapshots (match-score history)
| Column | Type | Notes |
|---|---|---|
| id | INTEGER PK | |
| user_id | INTEGER FK | |
| job_id | INTEGER FK | |
| match_score | REAL | 0.0 – 1.0 |
| snapshot_at | DATETIME | UTC |

---

## 5. Matching Engine (v1 — Deterministic)

```python
def compute_match(user_skills: set[str], job_skills: set[str]) -> float:
    if not job_skills:
        return 0.0
    return len(user_skills & job_skills) / len(job_skills)
```

- Skill names normalized to lowercase, stripped.
- Exact string match only in v1.
- Returns `float` in [0, 1]; multiplied by 100 for display.

### v2 Enhancement Path (Gemini)
- Semantic similarity replaces exact match.
- Gemini generates ranked learning plans from gap lists.
- Resume upload → Gemini extracts skills → auto-populates profile.

---

## 6. API Endpoint Summary

| Method | Path | Description |
|---|---|---|
| POST | `/auth/register` | Create account |
| POST | `/auth/login` | Return JWT pair |
| POST | `/auth/refresh` | Refresh access token |
| GET | `/users/me` | Current user profile |
| PUT | `/users/me` | Update profile |
| GET | `/skills` | List user skills |
| POST | `/skills` | Add skill |
| PUT | `/skills/{id}` | Update skill |
| DELETE | `/skills/{id}` | Remove skill |
| GET | `/jobs` | Paginated job list (filterable) |
| GET | `/jobs/{id}` | Job detail |
| GET | `/jobs/{id}/match` | Match score + breakdown for current user |
| GET | `/jobs/{id}/gap` | Full gap report for current user |
| GET | `/dashboard/feed` | Ranked job feed for current user |
| GET | `/dashboard/trend` | Match-score trend data |

---

## 7. Security Architecture

- All endpoints (except `/auth/*`) require `Authorization: Bearer <token>`.
- FastAPI dependency injection provides `current_user` to every protected route.
- Pydantic models reject unexpected fields; strict type coercion.
- `.env` file holds `SECRET_KEY`, `DATABASE_URL`; never committed.
- SQLite WAL mode prevents corruption under concurrent reads.
- Production: reverse proxy (nginx/Caddy) terminates TLS; FastAPI runs behind it.

---

## 8. Migration Path to Production

| Step | Action |
|---|---|
| Database | Swap `DATABASE_URL` to PostgreSQL; Alembic handles schema migration |
| Scaling | Uvicorn → Gunicorn + multiple workers; or containerize with Docker |
| Auth | Add OAuth2 social login (Google) via `authlib` |
| AI | Enable Gemini routes once `GEMINI_API_KEY` is set |
| Hosting | Cloud Run, Fly.io, or Railway for zero-ops deploys |

