// One expense as it is written to a backup file (amounts in cents, dates in Unix seconds).
export type BackupExpense = {
  title: string;
  amountCents: number;
  dateSeconds: number;
};

// Everything a backup restores. Ids are not kept: they are local to one database.
export type BackupData = {
  expenses: BackupExpense[];
  budgetCents: number | null;
};

export type BackupFile = {
  format: string;
  version: number;
  exportedAt: string;
  data: BackupData;
};

// What a restore will do, shown to the user before anything is replaced.
export type BackupSummary = {
  expensesCount: number;
  exportedAt: Date;
};

export type BackupErrorCode =
  | "backupInvalidFile"
  | "backupTooLarge"
  | "backupNewerVersion";

// `code` doubles as the translation key shown to the user.
export class BackupError extends Error {
  readonly code: BackupErrorCode;

  constructor(code: BackupErrorCode) {
    super(code);
    this.name = "BackupError";
    this.code = code;
  }
}
