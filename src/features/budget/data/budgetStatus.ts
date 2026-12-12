import type { ThemeColor } from '@shared/theme/colors';
import type { BudgetStatus } from '../utils/budgetSummary';

// Imperative color (ring tint, status dot) for each budget status.
export const statusColor: Record<BudgetStatus, ThemeColor> = {
  onTrack: 'primaryColor',
  spendingFast: 'warning',
  overBudget: 'error500',
};

// Text className for each budget status.
export const statusText: Record<BudgetStatus, string> = {
  onTrack: 'text-primaryColor',
  spendingFast: 'text-warning',
  overBudget: 'text-error500',
};
