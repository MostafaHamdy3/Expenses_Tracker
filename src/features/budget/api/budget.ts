import { MAX_AMOUNT_CENTS } from "../../../shared/db/schema";
import { getSetting, setSetting } from "../../../shared/db/settings";
import { fromCents, toCents } from "../../../shared/utils/money";

// The budget is stored in cents, like expense amounts.
const parseBudgetCents = (value: string | null): number => {
  const cents = Number(value);
  return Number.isInteger(cents) && cents > 0 && cents <= MAX_AMOUNT_CENTS ? cents : 0;
};

// Returns 0 when no (valid) budget has been set.
export const fetchBudget = async (): Promise<number> =>
  fromCents(parseBudgetCents(await getSetting("monthlyBudget")));

export const saveBudget = async (budget: number): Promise<number> => {
  const cents = toCents(budget);
  if (!Number.isFinite(cents) || cents <= 0 || cents > MAX_AMOUNT_CENTS) {
    throw new Error("budgetError");
  }
  await setSetting("monthlyBudget", String(cents));
  return fromCents(cents);
};
