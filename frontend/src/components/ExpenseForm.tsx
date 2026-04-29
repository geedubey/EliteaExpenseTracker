/**
 * Add / Edit Expense form.
 * EAX-6 (create flow), EAX-7 (validation), EAX-9 (input constraints & messages),
 * EAX-16 (edit flow via initialValues prop).
 */

import { useState, useEffect } from "react";
import type { ExpenseCreate, Expense } from "../types/expense";

interface FormErrors {
  title?: string;
  amount?: string;
  category?: string;
  date?: string;
}

interface Props {
  /** When provided, the form is in "edit" mode. */
  initialValues?: Expense;
  onSubmit: (data: ExpenseCreate) => Promise<void>;
  onCancel?: () => void;
  isSubmitting: boolean;
}

function validate(values: ExpenseCreate): FormErrors {
  const errors: FormErrors = {};
  if (!values.title.trim()) errors.title = "Title is required";
  if (!values.amount || values.amount <= 0)
    errors.amount = "Amount must be greater than 0";
  if (!values.category.trim()) errors.category = "Category is required";
  if (!values.date) errors.date = "Date is required";
  return errors;
}

export function ExpenseForm({
  initialValues,
  onSubmit,
  onCancel,
  isSubmitting,
}: Props) {
  const [title, setTitle] = useState(initialValues?.title ?? "");
  const [amount, setAmount] = useState(
    initialValues?.amount?.toString() ?? ""
  );
  const [category, setCategory] = useState(initialValues?.category ?? "");
  const [date, setDate] = useState(initialValues?.date ?? "");
  const [errors, setErrors] = useState<FormErrors>({});

  // Sync fields when initialValues changes (switching between edit targets).
  useEffect(() => {
    if (initialValues) {
      setTitle(initialValues.title);
      setAmount(initialValues.amount.toString());
      setCategory(initialValues.category);
      setDate(initialValues.date);
      setErrors({});
    }
  }, [initialValues]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const values: ExpenseCreate = {
      title,
      amount: parseFloat(amount),
      category,
      date,
    };
    const fieldErrors = validate(values);
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    await onSubmit(values);
    if (!initialValues) {
      // Reset only when adding (not editing).
      setTitle("");
      setAmount("");
      setCategory("");
      setDate("");
    }
  };

  const isEditing = !!initialValues;

  return (
    <form className="expense-form" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="ef-title">Title</label>
        <input
          id="ef-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          aria-describedby={errors.title ? "ef-title-err" : undefined}
          aria-invalid={!!errors.title}
          required
        />
        {errors.title && (
          <span id="ef-title-err" className="field-error" role="alert">
            {errors.title}
          </span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="ef-amount">Amount</label>
        <input
          id="ef-amount"
          type="number"
          min="0.01"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          aria-describedby={errors.amount ? "ef-amount-err" : undefined}
          aria-invalid={!!errors.amount}
          required
        />
        {errors.amount && (
          <span id="ef-amount-err" className="field-error" role="alert">
            {errors.amount}
          </span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="ef-category">Category</label>
        <input
          id="ef-category"
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-describedby={errors.category ? "ef-category-err" : undefined}
          aria-invalid={!!errors.category}
          required
        />
        {errors.category && (
          <span id="ef-category-err" className="field-error" role="alert">
            {errors.category}
          </span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="ef-date">Date</label>
        <input
          id="ef-date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          aria-describedby={errors.date ? "ef-date-err" : undefined}
          aria-invalid={!!errors.date}
          required
        />
        {errors.date && (
          <span id="ef-date-err" className="field-error" role="alert">
            {errors.date}
          </span>
        )}
      </div>

      <div className="form-actions">
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? isEditing
              ? "Saving…"
              : "Adding…"
            : isEditing
            ? "Save changes"
            : "Add expense"}
        </button>
        {isEditing && onCancel && (
          <button type="button" className="btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
