import type { ExpensesPeriod } from '@shared/utils/utility';

export type PeriodFilter = {
  period: ExpensesPeriod;
  /** Translation key of the chip label. */
  label: string;
  /** Translation key shown when the period has no expenses. */
  emptyText: string;
};

export const PERIOD_FILTERS: readonly PeriodFilter[] = [
  { period: 'all', label: 'all', emptyText: 'noExpenses' },
  { period: 'year', label: 'thisYear', emptyText: 'noExpensesThisYear' },
  { period: 'month', label: 'thisMonth', emptyText: 'noExpensesThisMonth' },
];

export const getEmptyTextKey = (period: ExpensesPeriod) =>
  PERIOD_FILTERS.find((filter) => filter.period === period)?.emptyText ?? 'noExpenses';
