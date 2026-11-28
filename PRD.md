# HireTrack AI — Product Requirements Document

## 1. Problem Statement

Early-career candidates (new graduates, career-switchers, junior professionals) face three compounding challenges:

1. **Discovery** — They cannot efficiently filter thousands of job postings to find roles that match their actual skill set.
2. **Self-assessment** — They lack objective visibility into which skills they are missing for a target role.
3. **Prioritization** — Without a gap analysis, they cannot decide which skills to develop first to maximize their employability.

---

## 2. Target Audience

| Persona | Description |
|---|---|
| **Fresh Graduate** | 0–1 year of experience; broad interests, narrow proven skills |
| **Career Switcher** | 2–8 years in a different field; needs lateral-skill mapping |
| **Junior Professional** | 1–3 years experience; seeking a step-up role |

**Out of scope (v1):** senior candidates, executive search, enterprise HR teams.

---

## 3. Existing Alternatives & Differentiators

| Product | What it does | Gap vs. HireTrack AI |
|---|---|---|
| LinkedIn Jobs | Broad job discovery | No skill-gap analysis; algorithmic black-box |
| Handshake | University-focused job board | No personalized gap analysis |
| Coursera Career Academy | Learning-to-job pathway | No live job matching |
| Jobscan | Resume–JD keyword match | No learning recommendations; no roadmap |
| Google Certificates | Credential + job board | Narrow scope (Google roles); no general mapping |

**HireTrack AI differentiator:** Deterministic skill matching (v1) → Gemini-powered intelligent gap analysis (v2), presented with an actionable, ranked learning roadmap.

---

## 4. Success Metrics

| Metric | Target (90 days post-launch) |
|---|---|
| Weekly Active Users | ≥ 500 |
| Skill-gap reports generated / user / week | ≥ 2 |
| Match accuracy (user-rated "relevant") | ≥ 70 % |
| p95 API response time | < 500 ms |
| Test coverage (backend) | ≥ 80 % |
| Zero P0 security incidents | ✓ |

---

## 5. Functional Requirements

### 5.1 User Accounts
- FR-01 Users can register and log in with email + password.
- FR-02 Passwords are hashed (bcrypt); JWT used for session management.
- FR-03 Users can update their profile (name, bio, target role).

### 5.2 Skill Profile
- FR-04 Users can add, edit, and remove skills from their profile.
- FR-05 Each skill has a name and self-assessed proficiency level (Beginner / Intermediate / Advanced).
- FR-06 Skill names are normalized against a canonical skill taxonomy.

### 5.3 Job Discovery
- FR-07 Users can browse paginated job listings ingested from a seeded dataset.
- FR-08 Users can filter by role title, location, and required skill tags.
- FR-09 Each listing shows required skills, company, location, and posting date.

### 5.4 Deterministic Skill Matching (v1)
- FR-10 The system computes a **match score** = (user skills ∩ job required skills) / job required skills.
- FR-11 Jobs are ranked by match score descending on the user's feed.
- FR-12 Each job card shows match percentage and a "you have / you need" skill breakdown.

### 5.5 Skill Gap Analysis
- FR-13 For any selected job, users can view a full gap report listing missing skills.
- FR-14 Missing skills are ranked by frequency across the user's saved / top-matched jobs.
- FR-15 Each missing skill links to a placeholder learning resource URL (v1 static; v2 Gemini-generated).

### 5.6 Progress Tracking
- FR-16 Users can mark skills as "in progress" or "learned."
- FR-17 A dashboard shows match-score trend over time (weekly snapshots).

### 5.7 AI Enhancement (v2 — post-MVP)
- FR-18 Gemini API generates personalized learning plans from gap analysis.
- FR-19 Gemini API parses free-text resume uploads to auto-populate skill profile.

---

## 6. Non-Functional Requirements

- NFR-01 Backend API p95 latency < 500 ms for all v1 endpoints.
- NFR-02 SQLite suitable for ≤ 10 k users; migration path to PostgreSQL documented.
- NFR-03 All secrets stored in environment variables; never committed to VCS.
- NFR-04 CORS restricted to configured frontend origin.
- NFR-05 Rate limiting on auth endpoints (60 req / min / IP).

---

## 7. Assumptions

- Job data is seeded from a static JSON dataset in v1 (no live scraping).
- Skill taxonomy is a curated static list maintained in the codebase.
- Users self-report skills; no verification in v1.
- Single-region deployment; no multi-tenancy.

---

## 8. Non-Goals (v1)

- Resume parsing or upload.
- Employer-side portal or job posting.
- Real-time job scraping / external API integration.
- Notifications or email digests.
- Mobile native app.
- AI/LLM features (deferred to v2).

---

## 9. Security & Privacy Requirements

- SEC-01 Passwords bcrypt-hashed with cost factor ≥ 12.
- SEC-02 JWTs signed with HS256; short-lived (15 min access + 7 day refresh).
- SEC-03 All API keys and secrets loaded from `.env`; `.env` in `.gitignore`.
- SEC-04 Input validated and sanitized on all endpoints (Pydantic models).
- SEC-05 SQLite WAL mode; parameterized queries only (no raw string interpolation).
- SEC-06 HTTPS enforced in production via reverse proxy.
- SEC-07 User data (email, skills) not logged to stdout in production.
- SEC-08 GDPR-ready: users can delete their account and all associated data.

---

## 10. Milestones

| Milestone | Scope | Acceptance Criteria |
|---|---|---|
| **M1 — Foundation** | Project scaffold, DB schema, auth endpoints | Tests pass; JWT flow verified |
| **M2 — Skill Profile** | CRUD skill endpoints + taxonomy | 80 % test coverage on skill module |
| **M3 — Job Feed** | Seed data, job listing endpoints, filters | Paginated results returned < 300 ms |
| **M4 — Matching** | Match score computation + ranked feed | Unit tests assert correct scoring |
| **M5 — Gap Analysis** | Per-job gap report endpoint | Gap report accurate for 5 test cases |
| **M6 — Frontend MVP** | React UI: auth, profile, feed, gap report | Manual smoke test passes |
| **M7 — Gemini (v2)** | LLM gap analysis + resume parsing | Gemini responses meaningful; costs tracked |

