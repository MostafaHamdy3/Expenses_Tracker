export type BudgetStatus = 'onTrack' | 'spendingFast' | 'overBudget';

// How far spending may run ahead of the month's progress before we warn.
export const PACE_TOLERANCE = 0.1;

export type BudgetSummary = {
  hasBudget: boolean;
  /** Budget minus spent; negative when over budget. */
  remaining: number;
  status: BudgetStatus;
  /** 0–100: the ring empties as money is spent, and shows full once over budget. */
  ringFill: number;
  /** What can still be spent per day for the rest of the month (2 decimals, rounded down). */
  perDay: number;
  usedPercent: number;
  daysLeft: number;
};

export const getDaysInMonth = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();

export const getBudgetSummary = (budget: number, spent: number, today: Date): BudgetSummary => {
  const daysInMonth = getDaysInMonth(today);
  const daysLeft = daysInMonth - today.getDate() + 1;

  const hasBudget = budget > 0;
  const remaining = budget - spent;
  const spentRatio = hasBudget ? spent / budget : 0;
  const monthRatio = today.getDate() / daysInMonth;

  const status: BudgetStatus =
    remaining < 0
      ? 'overBudget'
      : spentRatio > monthRatio + PACE_TOLERANCE
        ? 'spendingFast'
        : 'onTrack';

  const ringFill =
    status === 'overBudget' ? 100 : hasBudget ? Math.max(0, (remaining / budget) * 100) : 0;
  const perDay = Math.floor((Math.max(remaining, 0) / daysLeft) * 100) / 100;

  return {
    hasBudget,
    remaining,
    status,
    ringFill,
    perDay,
    usedPercent: Math.round(spentRatio * 100),
    daysLeft,
  };
};
