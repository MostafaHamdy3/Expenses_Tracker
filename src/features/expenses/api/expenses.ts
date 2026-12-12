import { getDatabase } from "../../../shared/db/database";
import {
  EXPENSE_TITLE_MAX_LENGTH,
  MAX_AMOUNT_CENTS,
  MAX_DATE_SECONDS,
  MIN_DATE_SECONDS,
} from "../../../shared/db/schema";
import { fromCents, toCents } from "../../../shared/utils/money";
import { type ExpensesPeriod, getPeriodStartSeconds } from "../../../shared/utils/utility";
import type { Expense, ExpenseInput } from "../types/expense";

// Keyset cursor: the last row of the previous page in (date DESC, id DESC) order.
export type ExpensesCursor = { dateSeconds: number; id: number };

export type ExpensesPage = {
  expenses: Expense[];
  nextCursor: ExpensesCursor | null;
};

type ExpenseRow = {
  id: number;
  title: string;
  amount_cents: number;
  date_seconds: number;
};

const PAGE_SIZE = 20;

const toExpense = (row: ExpenseRow): Expense => ({
  id: row.id,
  title: row.title,
  amount: fromCents(row.amount_cents),
  date: { seconds: row.date_seconds },
});

// Narrows user input to exactly what the table accepts; throws a translation key otherwise.
const toRowValues = (input: ExpenseInput) => {
  const title = input.title.trim();
  const amountCents = toCents(input.amount);
  const dateSeconds = Math.floor(input.date.seconds);

  if (title.length === 0 || title.length > EXPENSE_TITLE_MAX_LENGTH) {
    throw new Error("titleError");
  }
  if (!Number.isFinite(amountCents) || amountCents <= 0 || amountCents > MAX_AMOUNT_CENTS) {
    throw new Error("amountError");
  }
  if (!Number.isFinite(dateSeconds) || dateSeconds < MIN_DATE_SECONDS || dateSeconds > MAX_DATE_SECONDS) {
    throw new Error("dateError");
  }
  return { title, amountCents, dateSeconds };
};

const periodFilter = (period: ExpensesPeriod) => {
  const periodStart = getPeriodStartSeconds(period);
  return periodStart === null
    ? { clause: "", params: [] as number[] }
    : { clause: "date_seconds >= ?", params: [periodStart] };
};

export const fetchExpensesPage = async (
  period: ExpensesPeriod,
  cursor: ExpensesCursor | null,
): Promise<ExpensesPage> => {
  const db = await getDatabase();
  const conditions: string[] = [];
  const params: number[] = [];

  const filter = periodFilter(period);
  if (filter.clause) {
    conditions.push(filter.clause);
    params.push(...filter.params);
  }
  if (cursor) {
    // Row-value comparison walks the (date_seconds, id) index without OFFSET scans.
    conditions.push("(date_seconds, id) < (?, ?)");
    params.push(cursor.dateSeconds, cursor.id);
  }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  // Fetch one extra row to know whether another page exists.
  const rows = await db.getAllAsync<ExpenseRow>(
    `SELECT id, title, amount_cents, date_seconds FROM expenses ${where}
     ORDER BY date_seconds DESC, id DESC LIMIT ?`,
    [...params, PAGE_SIZE + 1],
  );

  const hasMore = rows.length > PAGE_SIZE;
  const pageRows = hasMore ? rows.slice(0, PAGE_SIZE) : rows;
  const last = pageRows[pageRows.length - 1];

  return {
    expenses: pageRows.map(toExpense),
    nextCursor: hasMore && last ? { dateSeconds: last.date_seconds, id: last.id } : null,
  };
};

export const fetchExpensesTotal = async (period: ExpensesPeriod): Promise<number> => {
  const db = await getDatabase();
  const filter = periodFilter(period);
  const row = await db.getFirstAsync<{ total: number | null }>(
    `SELECT SUM(amount_cents) AS total FROM expenses ${filter.clause ? `WHERE ${filter.clause}` : ""}`,
    filter.params,
  );
  return fromCents(row?.total ?? 0);
};

export const addExpense = async (input: ExpenseInput): Promise<void> => {
  const db = await getDatabase();
  const { title, amountCents, dateSeconds } = toRowValues(input);
  await db.runAsync(
    "INSERT INTO expenses (title, amount_cents, date_seconds) VALUES (?, ?, ?)",
    title,
    amountCents,
    dateSeconds,
  );
};

export const updateExpense = async ({ id, data }: { id: number; data: ExpenseInput }): Promise<void> => {
  const db = await getDatabase();
  const { title, amountCents, dateSeconds } = toRowValues(data);
  await db.runAsync(
    "UPDATE expenses SET title = ?, amount_cents = ?, date_seconds = ? WHERE id = ?",
    title,
    amountCents,
    dateSeconds,
    id,
  );
};

export const deleteExpense = async (id: number): Promise<void> => {
  const db = await getDatabase();
  await db.runAsync("DELETE FROM expenses WHERE id = ?", id);
};
