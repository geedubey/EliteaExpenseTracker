/**
 * Expense table with edit/delete per row and a totals summary.
 * EAX-16 — edit/delete UI and summary.
 */

import type { Expense } from "../types/expense";

interface Props {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDelete: (id: number) => Promise<void>;
  deletingId: number | null;
}

export function ExpenseList({ expenses, onEdit, onDelete, deletingId }: Props) {
  if (expenses.length === 0) {
    return <p className="empty-state">No expenses yet. Add one above.</p>;
  }

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  // Group totals by category for the summary.
  const byCategory = expenses.reduce<Record<string, number>>((acc, e) => {
    acc[e.category] = (acc[e.category] ?? 0) + e.amount;
    return acc;
  }, {});

  return (
    <>
      {/* Summary section */}
      <section className="summary" aria-label="Expense summary">
        <div className="summary-total">
          Total: <strong>${total.toFixed(2)}</strong>
        </div>
        <div className="summary-categories">
          {Object.entries(byCategory)
            .sort(([, a], [, b]) => b - a)
            .map(([cat, amt]) => (
              <span key={cat} className="category-chip">
                {cat}: ${amt.toFixed(2)}
              </span>
            ))}
        </div>
      </section>

      {/* Expense table */}
      <div className="table-wrapper">
        <table className="expense-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Amount</th>
              <th>Category</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((exp) => (
              <tr key={exp.id}>
                <td>{exp.title}</td>
                <td>${exp.amount.toFixed(2)}</td>
                <td>{exp.category}</td>
                <td>{exp.date}</td>
                <td className="actions-cell">
                  <button
                    className="btn-icon btn-edit"
                    onClick={() => onEdit(exp)}
                    aria-label={`Edit ${exp.title}`}
                  >
                    Edit
                  </button>
                  <button
                    className="btn-icon btn-delete"
                    onClick={() => onDelete(exp.id)}
                    disabled={deletingId === exp.id}
                    aria-label={`Delete ${exp.title}`}
                  >
                    {deletingId === exp.id ? "…" : "Delete"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
