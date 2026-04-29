"""FastAPI router for the /expenses resource (EAX-2, EAX-3)."""

from fastapi import APIRouter, HTTPException

from .db import get_connection
from .models import Expense, ExpenseCreate, ExpenseUpdate

router = APIRouter(prefix="/expenses", tags=["expenses"])


def _row_to_expense(row) -> Expense:
    return Expense(
        id=row["id"],
        title=row["title"],
        amount=row["amount"],
        category=row["category"],
        date=row["date"],
    )


@router.post("", response_model=Expense, status_code=201)
def create_expense(expense: ExpenseCreate) -> Expense:
    """Create a new expense and return it with its generated id."""
    conn = get_connection()
    try:
        cursor = conn.cursor()
        cursor.execute(
            "INSERT INTO expenses (title, amount, category, date) VALUES (?, ?, ?, ?)",
            (expense.title, expense.amount, expense.category, expense.date),
        )
        conn.commit()
        new_id = cursor.lastrowid
    finally:
        conn.close()

    return Expense(
        id=new_id,
        title=expense.title,
        amount=expense.amount,
        category=expense.category,
        date=expense.date,
    )


@router.get("", response_model=list[Expense])
def list_expenses() -> list[Expense]:
    """Return all expenses ordered by date descending."""
    conn = get_connection()
    try:
        rows = conn.execute(
            "SELECT id, title, amount, category, date FROM expenses ORDER BY date DESC, id DESC"
        ).fetchall()
    finally:
        conn.close()
    return [_row_to_expense(r) for r in rows]


@router.get("/{expense_id}", response_model=Expense)
def get_expense(expense_id: int) -> Expense:
    """Return a single expense by id."""
    conn = get_connection()
    try:
        row = conn.execute(
            "SELECT id, title, amount, category, date FROM expenses WHERE id = ?",
            (expense_id,),
        ).fetchone()
    finally:
        conn.close()

    if row is None:
        raise HTTPException(status_code=404, detail="Expense not found")
    return _row_to_expense(row)


@router.put("/{expense_id}", response_model=Expense)
def update_expense(expense_id: int, expense: ExpenseUpdate) -> Expense:
    """Full-replace update for an existing expense."""
    conn = get_connection()
    try:
        row = conn.execute(
            "SELECT id FROM expenses WHERE id = ?", (expense_id,)
        ).fetchone()
        if row is None:
            raise HTTPException(status_code=404, detail="Expense not found")

        conn.execute(
            "UPDATE expenses SET title=?, amount=?, category=?, date=? WHERE id=?",
            (expense.title, expense.amount, expense.category, expense.date, expense_id),
        )
        conn.commit()
    finally:
        conn.close()

    return Expense(
        id=expense_id,
        title=expense.title,
        amount=expense.amount,
        category=expense.category,
        date=expense.date,
    )


@router.delete("/{expense_id}")
def delete_expense(expense_id: int) -> dict:
    """Delete an expense by id."""
    conn = get_connection()
    try:
        row = conn.execute(
            "SELECT id FROM expenses WHERE id = ?", (expense_id,)
        ).fetchone()
        if row is None:
            raise HTTPException(status_code=404, detail="Expense not found")

        conn.execute("DELETE FROM expenses WHERE id = ?", (expense_id,))
        conn.commit()
    finally:
        conn.close()

    return {"message": "Expense deleted"}
