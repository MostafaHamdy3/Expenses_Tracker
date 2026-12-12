import { useState } from 'react';

import { normalizeAmountInput } from '@shared/utils/amountInput';
import type { Expense, ExpenseInput } from '../types/expense';
import { todayString, yesterdayString } from '../utils/expenseDate';
import {
  type ExpenseFormValues,
  getInitialFormValues,
  isExpenseFormChanged,
  toExpenseInput,
  validateExpenseForm,
} from '../utils/expenseForm';

export type QuickDate = {
  /** Translation key. */
  label: string;
  /** Local "YYYY-MM-DD". */
  value: string;
};

// Field values and validation of the add / edit expense form.
export const useExpenseForm = (expense?: Expense) => {
  const [values, setValues] = useState<ExpenseFormValues>(() => getInitialFormValues(expense));
  const [titleIsValid, setTitleIsValid] = useState<boolean>(true);
  const [amountIsValid, setAmountIsValid] = useState<boolean>(true);

  const setTitle = (title: string) => {
    setValues((current) => ({ ...current, title }));
    setTitleIsValid(true);
  };

  const setAmount = (text: string) => {
    const amount = normalizeAmountInput(text);
    if (amount === null) return;
    setValues((current) => ({ ...current, amount }));
    setAmountIsValid(true);
  };

  const setDate = (date: string) => {
    setValues((current) => ({ ...current, date }));
  };

  // Shows the field errors and returns the data to save, or null when invalid.
  const validate = (): ExpenseInput | null => {
    const validity = validateExpenseForm(values);
    setTitleIsValid(validity.titleIsValid);
    setAmountIsValid(validity.amountIsValid);
    return toExpenseInput(values);
  };

  const reset = () => setValues(getInitialFormValues());

  const quickDates: QuickDate[] = [
    { label: 'today', value: todayString() },
    { label: 'yesterday', value: yesterdayString() },
  ];

  return {
    values,
    titleIsValid,
    amountIsValid,
    isChanged: isExpenseFormChanged(values, expense),
    quickDates,
    setTitle,
    setAmount,
    setDate,
    validate,
    reset,
  };
};
