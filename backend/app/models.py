"""Pydantic models for request/response validation (EAX-8, EAX-7)."""

from datetime import date as _date
from pydantic import BaseModel, field_validator


class ExpenseCreate(BaseModel):
    """Request body for POST /expenses and PUT /expenses/{id}."""

    title: str
    amount: float
    category: str
    date: str  # stored/returned as YYYY-MM-DD string

    @field_validator("title")
    @classmethod
    def title_non_empty(cls, v: str) -> str:
        if not v.strip():
            raise ValueError("Title must not be empty")
        return v.strip()

    @field_validator("amount")
    @classmethod
    def amount_positive(cls, v: float) -> float:
        if v <= 0:
            raise ValueError("Amount must be greater than 0")
        return v

    @field_validator("category")
    @classmethod
    def category_non_empty(cls, v: str) -> str:
        if not v.strip():
            raise ValueError("Category must not be empty")
        return v.strip()

    @field_validator("date")
    @classmethod
    def date_valid_format(cls, v: str) -> str:
        try:
            _date.fromisoformat(v)
        except ValueError:
            raise ValueError("Date must be a valid YYYY-MM-DD string")
        return v


# ExpenseUpdate is the same shape as ExpenseCreate (full replace via PUT).
ExpenseUpdate = ExpenseCreate


class Expense(ExpenseCreate):
    """Full expense record including the auto-generated id."""

    id: int

    model_config = {"from_attributes": True}
