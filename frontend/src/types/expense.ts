/**
 * TypeScript types for the Expense resource.
 * EAX-12 / EAX-13 — eliminate `any`, use typed interfaces from LLD §3.
 */

export interface Expense {
  id: number;
  title: string;
  amount: number;
  category: string;
  date: string; // YYYY-MM-DD
}

export type ExpenseCreate = Omit<Expense, "id">;
export type ExpenseUpdate = ExpenseCreate;
