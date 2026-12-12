import { parseAmount } from '@shared/utils/amountInput';
import { getFormattedDate } from '@shared/utils/utility';
import type { Expense, ExpenseInput } from '../types/expense';
import { toDateSeconds, todayString } from './expenseDate';

export type ExpenseFormValues = {
  title: string;
  /** Normalized amount text, see normalizeAmountInput. */
  amount: string;
  /** Local "YYYY-MM-DD". */
  date: string;
};

export type ExpenseFormValidity = {
  titleIsValid: boolean;
  amountIsValid: boolean;
};

export const getInitialFormValues = (expense?: Expense): ExpenseFormValues => ({
  title: expense?.title ?? '',
  amount: expense?.amount ? String(expense.amount) : '',
  date: expense ? getFormattedDate(expense.date.seconds) : todayString(),
});

export const validateExpenseForm = (values: ExpenseFormValues): ExpenseFormValidity => ({
  titleIsValid: values.title.trim().length > 0,
  amountIsValid: parseAmount(values.amount) !== null,
});

// The data to save, or null when the form is not valid.
export const toExpenseInput = (values: ExpenseFormValues): ExpenseInput | null => {
  const title = values.title.trim();
  const amount = parseAmount(values.amount);
  if (!title || amount === null) return null;
  return { title, amount, date: { seconds: toDateSeconds(values.date) } };
};

// A new expense can always be submitted; an edit only once something differs.
export const isExpenseFormChanged = (values: ExpenseFormValues, expense?: Expense) =>
  !expense ||
  values.title !== expense.title ||
  Number(values.amount) !== expense.amount ||
  values.date !== getFormattedDate(expense.date.seconds);
