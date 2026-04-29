"""Database connection and initialisation (EAX-14, EAX-8)."""

import os
import sqlite3

# Allow the DB path to be overridden via environment variable for testing.
DB_PATH: str = os.getenv("DB_PATH", "expenses.db")


def get_connection() -> sqlite3.Connection:
    """Return a new SQLite connection with row_factory set."""
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    """Create the expenses table if it does not already exist.

    Schema matches the LLD exactly:
      - amount stored as REAL (not TEXT) — EAX-8
      - CHECK(amount > 0) enforced at DB level
    """
    conn = get_connection()
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS expenses (
            id        INTEGER PRIMARY KEY AUTOINCREMENT,
            title     TEXT    NOT NULL,
            amount    REAL    NOT NULL CHECK(amount > 0),
            category  TEXT    NOT NULL,
            date      TEXT    NOT NULL
        )
        """
    )
    conn.commit()
    conn.close()
