import type { Expense } from '../types/expense';
import { toDateSeconds, toLocalDate } from '../utils/expenseDate';
import {
  getInitialFormValues,
  isExpenseFormChanged,
  toExpenseInput,
  validateExpenseForm,
} from '../utils/expenseForm';

const expense: Expense = {
  id: 7,
  title: 'Coffee',
  amount: 12.5,
  date: { seconds: toDateSeconds('2026-03-14') },
};

describe('expenseDate', () => {
  it('reads "YYYY-MM-DD" as a local date', () => {
    const date = toLocalDate('2026-03-14');
    expect([date.getFullYear(), date.getMonth(), date.getDate(), date.getHours()]).toEqual([
      2026, 2, 14, 0,
    ]);
  });
});

describe('expenseForm', () => {
  it('starts from the expense being edited', () => {
    expect(getInitialFormValues(expense)).toEqual({
      title: 'Coffee',
      amount: '12.5',
      date: '2026-03-14',
    });
  });

  it('starts empty for a new expense', () => {
    const values = getInitialFormValues();
    expect(values.title).toBe('');
    expect(values.amount).toBe('');
  });

  it('flags an empty title and a missing amount', () => {
    expect(validateExpenseForm({ title: '  ', amount: '', date: '2026-03-14' })).toEqual({
      titleIsValid: false,
      amountIsValid: false,
    });
    expect(toExpenseInput({ title: '  ', amount: '', date: '2026-03-14' })).toBeNull();
  });

  it('builds the input with a trimmed title and the local midnight', () => {
    expect(toExpenseInput({ title: ' Tea ', amount: '3.25', date: '2026-03-14' })).toEqual({
      title: 'Tea',
      amount: 3.25,
      date: { seconds: toDateSeconds('2026-03-14') },
    });
  });

  it('knows whether an edit changed anything', () => {
    const values = getInitialFormValues(expense);
    expect(isExpenseFormChanged(values, expense)).toBe(false);
    expect(isExpenseFormChanged({ ...values, amount: '13' }, expense)).toBe(true);
    expect(isExpenseFormChanged(values)).toBe(true);
  });
});
