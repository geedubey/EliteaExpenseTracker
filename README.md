# Personal Expense Tracker

A **starter project** for an SDLC workshop. This is an intentionally minimal ("thin") implementation used as a baseline for the **Analysis phase** — participants identify the gaps below as enhancements to design and implement.

## Tech Stack

| Layer    | Technology                        |
|----------|-----------------------------------|
| Backend  | Python 3.9+, FastAPI, SQLite      |
| Frontend | TypeScript, React, Vite           |
| Tools    | `uv` (Python package manager), npm |

## Project Structure

```
codemie-capstone-expense-tracker/
├── backend/
│   ├── main.py            # FastAPI app (single-file, intentional technical debt)
│   ├── pyproject.toml     # Project dependencies managed by uv
│   └── uv.lock
└── frontend/
    ├── src/
    │   └── App.tsx        # React app (local state only, no API connection yet)
    ├── package.json
    └── vite.config.ts
```

## Getting Started

### Prerequisites
- Python 3.9+
- Node.js 18+
- [`uv`](https://github.com/astral-sh/uv) — `pip install uv`

### Backend

```bash
cd backend

# Install dependencies & start the API server
uv run uvicorn main:app --reload
```

API runs at: `http://localhost:8000`
Interactive docs at: `http://localhost:8000/docs`

### Frontend

```bash
cd frontend

npm install
npm run dev
```

App runs at: `http://localhost:5173`

## Intentional Gaps (Workshop Analysis Targets)

These are **deliberate issues** to identify and fix during the workshop:

| # | Gap | Location |
|---|-----|----------|
| 1 | **Technical Debt** — entire backend in a single `main.py`, no modularity | `backend/main.py` |
| 2 | **Missing CRUD** — only `POST /expenses` implemented; no GET, PUT, DELETE | `backend/main.py` |
| 3 | **No Validation** — `amount` accepts text, negatives, or empty strings | `backend/main.py`, `App.tsx` |
| 4 | **No Type Safety** — `any` used throughout instead of TypeScript interfaces | `frontend/src/App.tsx` |
| 5 | **No API Integration** — frontend stores data in local state only (TODO comment marks the spot) | `frontend/src/App.tsx` |
| 6 | **No Styling** — raw HTML tags, no CSS or component library | `frontend/src/App.tsx` |
| 7 | **Security Debt** — CORS wildcard `allow_origins=["*"]` | `backend/main.py` |
