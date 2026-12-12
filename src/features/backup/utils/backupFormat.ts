import {
  EXPENSE_TITLE_MAX_LENGTH,
  MAX_AMOUNT_CENTS,
  MAX_DATE_SECONDS,
  MIN_DATE_SECONDS,
} from "../../../shared/db/schema";
import {
  BackupError,
  type BackupData,
  type BackupExpense,
  type BackupFile,
} from "../types/backup";

// Pure (no I/O) so the file format can be reasoned about and tested on its own.

export const BACKUP_FORMAT = "expense-tracker-backup";
// Bump when the file shape changes, and teach `parseBackup` to read the older versions.
export const BACKUP_VERSION = 1;
// Guards memory: a real backup of years of expenses is a few MB.
export const MAX_BACKUP_BYTES = 20 * 1024 * 1024;
export const MAX_BACKUP_EXPENSES = 200_000;

export const serializeBackup = (data: BackupData, exportedAt: Date): string => {
  const file: BackupFile = {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    exportedAt: exportedAt.toISOString(),
    data,
  };
  return JSON.stringify(file);
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isIntegerInRange = (value: unknown, min: number, max: number): value is number =>
  typeof value === "number" && Number.isInteger(value) && value >= min && value <= max;

// Reads only the known fields, so extra keys (or `__proto__` tricks) in the file are ignored.
const parseExpense = (value: unknown): BackupExpense => {
  if (!isRecord(value)) throw new BackupError("backupInvalidFile");

  const { title, amountCents, dateSeconds } = value;
  const trimmedTitle = typeof title === "string" ? title.trim() : "";
  if (trimmedTitle.length === 0 || trimmedTitle.length > EXPENSE_TITLE_MAX_LENGTH) {
    throw new BackupError("backupInvalidFile");
  }
  if (!isIntegerInRange(amountCents, 1, MAX_AMOUNT_CENTS)) {
    throw new BackupError("backupInvalidFile");
  }
  if (!isIntegerInRange(dateSeconds, MIN_DATE_SECONDS, MAX_DATE_SECONDS)) {
    throw new BackupError("backupInvalidFile");
  }
  return { title: trimmedTitle, amountCents, dateSeconds };
};

const parseBudgetCents = (value: unknown): number | null => {
  if (value === null || value === undefined) return null;
  if (!isIntegerInRange(value, 1, MAX_AMOUNT_CENTS)) throw new BackupError("backupInvalidFile");
  return value;
};

// Validates an untrusted backup file completely before anything is written to the database.
export const parseBackup = (text: string): { data: BackupData; exportedAt: Date } => {
  if (text.length > MAX_BACKUP_BYTES) throw new BackupError("backupTooLarge");

  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    throw new BackupError("backupInvalidFile");
  }

  if (!isRecord(raw) || raw.format !== BACKUP_FORMAT || !isRecord(raw.data)) {
    throw new BackupError("backupInvalidFile");
  }
  if (!isIntegerInRange(raw.version, 1, Number.MAX_SAFE_INTEGER)) {
    throw new BackupError("backupInvalidFile");
  }
  if (raw.version > BACKUP_VERSION) throw new BackupError("backupNewerVersion");

  const exportedAt = typeof raw.exportedAt === "string" ? new Date(raw.exportedAt) : null;
  if (!exportedAt || Number.isNaN(exportedAt.getTime())) {
    throw new BackupError("backupInvalidFile");
  }

  const { expenses, budgetCents } = raw.data;
  if (!Array.isArray(expenses)) throw new BackupError("backupInvalidFile");
  if (expenses.length > MAX_BACKUP_EXPENSES) throw new BackupError("backupTooLarge");

  return {
    data: {
      expenses: expenses.map(parseExpense),
      budgetCents: parseBudgetCents(budgetCents),
    },
    exportedAt,
  };
};
