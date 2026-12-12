export const EXPENSE_TITLE_MAX_LENGTH = 30;
export const MAX_AMOUNT_CENTS = 999_999_999 * 100;
export const MIN_DATE_SECONDS = 0;
export const MAX_DATE_SECONDS = 4_102_444_800;

export const MIGRATIONS: readonly string[] = [
  `
  CREATE TABLE expenses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL CHECK (length(title) BETWEEN 1 AND ${EXPENSE_TITLE_MAX_LENGTH}),
    amount_cents INTEGER NOT NULL CHECK (amount_cents > 0 AND amount_cents <= ${MAX_AMOUNT_CENTS}),
    date_seconds INTEGER NOT NULL CHECK (date_seconds BETWEEN ${MIN_DATE_SECONDS} AND ${MAX_DATE_SECONDS})
  );
  CREATE INDEX idx_expenses_date ON expenses (date_seconds DESC, id DESC);

  CREATE TABLE settings (
    key TEXT PRIMARY KEY NOT NULL,
    value TEXT NOT NULL
  );
  `,
];

export const SCHEMA_VERSION = MIGRATIONS.length;
