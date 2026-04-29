/**
 * API client for the /expenses resource.
 * EAX-4 (Connect UI to backend), EAX-5 (list), EAX-6 (create).
 * Error handling per LLD §5 — throws on non-2xx so callers can show banners.
 */

import type { Expense, ExpenseCreate, ExpenseUpdate } from "../types/expense";

const BASE_URL = "http://localhost:8000";

/** Throw a descriptive error for non-2xx responses. */
async function assertOk(res: Response): Promise<void> {
  if (!res.ok) {
    let detail = `HTTP ${res.status}`;
    try {
      const body = await res.json();
      if (body?.detail) {
        detail =
          typeof body.detail === "string"
            ? body.detail
            : JSON.stringify(body.detail);
      }
    } catch {
      // body wasn't JSON — keep the status string
    }
    throw new Error(detail);
  }
}

/** GET /expenses — list all. */
export async function fetchExpenses(): Promise<Expense[]> {
  const res = await fetch(`${BASE_URL}/expenses`);
  await assertOk(res);
  return res.json() as Promise<Expense[]>;
}

/** POST /expenses — create. */
export async function createExpense(data: ExpenseCreate): Promise<Expense> {
  const res = await fetch(`${BASE_URL}/expenses`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  await assertOk(res);
  return res.json() as Promise<Expense>;
}

/** PUT /expenses/{id} — full update. */
export async function updateExpense(
  id: number,
  data: ExpenseUpdate
): Promise<Expense> {
  const res = await fetch(`${BASE_URL}/expenses/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  await assertOk(res);
  return res.json() as Promise<Expense>;
}

/** DELETE /expenses/{id}. */
export async function deleteExpense(id: number): Promise<void> {
  const res = await fetch(`${BASE_URL}/expenses/${id}`, {
    method: "DELETE",
  });
  await assertOk(res);
}
