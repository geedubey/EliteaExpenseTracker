/**
 * Root application component.
 *
 * Implements:
 *   EAX-4  — UI connected to backend API
 *   EAX-5  — list loading from GET /expenses
 *   EAX-6  — create flow via POST /expenses
 *   EAX-7  — end-to-end input validation
 *   EAX-9  — frontend input constraints & validation messages
 *   EAX-12 / EAX-13 — TypeScript type safety, no `any`
 *   EAX-16 — edit/delete UI and summary
 */

import { useState, useEffect, useCallback } from "react";
import type { Expense, ExpenseCreate } from "./types/expense";
import {
  fetchExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
} from "./api/expenses";
import { ExpenseForm } from "./components/ExpenseForm";
import { ExpenseList } from "./components/ExpenseList";
import { ErrorBanner } from "./components/ErrorBanner";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  // EAX-5: load expenses from backend on mount.
  const loadExpenses = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const data = await fetchExpenses();
      setExpenses(data);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : "Failed to load expenses");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadExpenses();
  }, [loadExpenses]);

  // EAX-6: create or EAX-16: update.
  const handleFormSubmit = async (data: ExpenseCreate) => {
    setIsSubmitting(true);
    setActionError(null);
    try {
      if (editingExpense) {
        const updated = await updateExpense(editingExpense.id, data);
        setExpenses((prev) =>
          prev.map((e) => (e.id === updated.id ? updated : e))
        );
        setEditingExpense(null);
      } else {
        const created = await createExpense(data);
        setExpenses((prev) => [created, ...prev]);
      }
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : "Failed to save expense"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // EAX-16: delete.
  const handleDelete = async (id: number) => {
    setDeletingId(id);
    setActionError(null);
    try {
      await deleteExpense(id);
      setExpenses((prev) => prev.filter((e) => e.id !== id));
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : "Failed to delete expense"
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Personal Expense Tracker</h1>
      </header>

      <main className="app-main">
        {/* Error banners (EAX-4 §5) */}
        {loadError && (
          <ErrorBanner
            message={`Could not load expenses: ${loadError}`}
            onDismiss={() => setLoadError(null)}
          />
        )}
        {actionError && (
          <ErrorBanner
            message={actionError}
            onDismiss={() => setActionError(null)}
          />
        )}

        {/* Add / Edit form */}
        <section className="form-section">
          <h2>{editingExpense ? "Edit Expense" : "Add Expense"}</h2>
          <ExpenseForm
            key={editingExpense?.id ?? "new"}
            initialValues={editingExpense ?? undefined}
            onSubmit={handleFormSubmit}
            onCancel={() => setEditingExpense(null)}
            isSubmitting={isSubmitting}
          />
        </section>

        {/* Expense list */}
        <section className="list-section">
          <h2>Expenses</h2>
          {isLoading ? (
            <p className="loading-state">Loading…</p>
          ) : (
            <ExpenseList
              expenses={expenses}
              onEdit={(expense) => {
                setEditingExpense(expense);
                setActionError(null);
              }}
              onDelete={handleDelete}
              deletingId={deletingId}
            />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
