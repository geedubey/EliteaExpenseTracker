"""Application entry-point (EAX-14: modular refactor).

Run with:  uvicorn main:app --reload
"""

import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.db import init_db
from app.routers import router

# ---------------------------------------------------------------------------
# CORS — EAX-10: restrict origins instead of wildcard.
# Add additional origins to ALLOWED_ORIGINS env-var (comma-separated) if needed.
# ---------------------------------------------------------------------------
_env_origins = os.getenv("ALLOWED_ORIGINS", "")
ALLOWED_ORIGINS: list[str] = (
    [o.strip() for o in _env_origins.split(",") if o.strip()]
    if _env_origins
    else ["http://localhost:5173", "http://127.0.0.1:5173"]
)

app = FastAPI(title="Expense Tracker API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["Content-Type", "Accept"],
)

# Initialise the database on startup.
init_db()

# Mount the expenses router.
app.include_router(router)
