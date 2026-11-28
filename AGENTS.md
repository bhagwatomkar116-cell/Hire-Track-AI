# HireTrack AI — Agent Guidelines

## Principles

- **Incremental Implementation:** Build only the smallest unit of work needed to pass the current milestone. No speculative features.
- **Testing:** Every new function or endpoint must have a corresponding unit or integration test. Visual inspection is not a substitute for automated tests.
- **Secret Protection:** All secrets (API keys, `SECRET_KEY`, database credentials) must be loaded from environment variables. Never hardcode or commit secrets. The `.env` file is in `.gitignore`.
- **Concise Reports:** After every task, produce a report in exactly this format (no more, no less):

---

## Report Format

```
STATUS   <one of: ✅ Done | ⚠️ Partial | ❌ Blocked>

BUILT
- <item 1>
- <item 2>          ← max 3 bullet points
- <item 3>

REVIEW
- <file or module 1>
- <file or module 2> ← max 3 files
- <file or module 3>

VERIFY
$ <command>
> <actual output>

ISSUES
<"None" or brief description of blockers>

NEXT
<exactly one next action>
```

---

## Implementation Workflow

1. **Plan** — Define the smallest unit of work for the current milestone. Write it down before coding.
2. **Code** — Implement core functionality first (deterministic matching before AI). One module at a time.
3. **Test** — Write or update unit tests. Run the test suite. Confirm ≥ 80 % coverage on the changed module.
4. **Report** — Fill in the report format above. Be factual; include real command output.

---

## Coding Standards

### Backend (Python / FastAPI)
- Python 3.12+; type hints on all function signatures.
- Pydantic v2 for all request/response schemas.
- SQLAlchemy 2.0 async sessions; parameterized queries only.
- `pytest` with `httpx.AsyncClient` for endpoint tests.
- Coverage threshold: 80 % per module; enforced with `pytest --cov`.

### Frontend (React / TypeScript / Vite)
- Strict TypeScript (`"strict": true` in `tsconfig.json`).
- No `any` types; no unhandled promise rejections.
- Vitest + Testing Library for component tests.
- API calls go through the typed client in `src/api/`.

### Git
- Branch per milestone: `m1-foundation`, `m2-skills`, etc.
- Commit message: `[M1] Add JWT auth endpoint`.
- Never commit: `.env`, `*.db`, `__pycache__`, `node_modules`.

---

## Milestone Checklist

| Milestone | Branch | Done When |
|---|---|---|
| M1 — Foundation | `m1-foundation` | Auth tests pass; JWT flow verified end-to-end |
| M2 — Skill Profile | `m2-skills` | CRUD skill tests pass; taxonomy enforced |
| M3 — Job Feed | `m3-jobs` | Paginated job list < 300 ms; seed data loaded |
| M4 — Matching | `m4-matching` | Unit tests assert correct match scores |
| M5 — Gap Analysis | `m5-gap` | Gap report accurate for 5 deterministic test cases |
| M6 — Frontend | `m6-frontend` | Manual smoke test passes all user flows |
| M7 — Gemini | `m7-gemini` | AI features gated by `GEMINI_API_KEY`; costs tracked |

---

## Security Checklist (run before every merge)

- [ ] No secrets in source code or commit history.
- [ ] `.env` present in `.gitignore`.
- [ ] All new endpoints have authentication dependency.
- [ ] Pydantic schema rejects unexpected fields.
- [ ] No raw string SQL; all queries parameterized.
- [ ] `pytest` suite passes with zero failures.

