import { getDocumentAsync } from "expo-document-picker";
import { Directory, File, Paths } from "expo-file-system";
import { Platform } from "react-native";

import { getDatabase } from "../../../shared/db/database";
import { MAX_AMOUNT_CENTS } from "../../../shared/db/schema";
import { deleteSetting, getSetting, setSetting } from "../../../shared/db/settings";
import { getFormattedDate } from "../../../shared/utils/utility";
import { BackupError, type BackupData, type BackupSummary } from "../types/backup";
import { MAX_BACKUP_BYTES, parseBackup, serializeBackup } from "../utils/backupFormat";

// Earlier versions staged exports here before sharing them; any copy left over is removed.
const legacyExportDirectory = () => new Directory(Paths.cache, "backups");

// What the folder pickers reject with when the user closes them (iOS / Android).
const PICKER_CANCELLED_CODES = new Set(["ERR_FILE_PICKING_CANCELLED", "ERR_PICKER_CANCELLED"]);

const isPickerCancelled = (error: unknown) =>
  typeof error === "object" &&
  error !== null &&
  "code" in error &&
  typeof error.code === "string" &&
  PICKER_CANCELLED_CODES.has(error.code);

const pad = (value: number) => String(value).padStart(2, "0");

// Includes the time so a second export on the same day never collides with the first.
const backupFileName = (date: Date) =>
  `expense-tracker-backup-${getFormattedDate(date.getTime() / 1000)}_${pad(date.getHours())}-${pad(date.getMinutes())}-${pad(date.getSeconds())}.json`;

type ExpenseRow = { title: string; amount_cents: number; date_seconds: number };

const readBackupData = async (): Promise<BackupData> => {
  const db = await getDatabase();
  const rows = await db.getAllAsync<ExpenseRow>(
    "SELECT title, amount_cents, date_seconds FROM expenses ORDER BY date_seconds, id",
  );
  const budget = Number(await getSetting("monthlyBudget"));

  return {
    expenses: rows.map((row) => ({
      title: row.title,
      amountCents: row.amount_cents,
      dateSeconds: row.date_seconds,
    })),
    budgetCents: Number.isInteger(budget) && budget > 0 && budget <= MAX_AMOUNT_CENTS ? budget : null,
  };
};

export const fetchLastBackupAt = async (): Promise<Date | null> => {
  const value = Number(await getSetting("lastBackupAt"));
  return Number.isInteger(value) && value > 0 ? new Date(value) : null;
};

// Lets the user choose a folder (Files, iCloud Drive, Google Drive…) and writes the backup
// straight into it, so the date is recorded only once the file is really saved. Nothing is
// sent anywhere by the app itself. Returns null when the user cancels.
export const exportBackup = async (): Promise<Date | null> => {
  const legacyDirectory = legacyExportDirectory();
  if (legacyDirectory.exists) legacyDirectory.delete();

  let directory: Directory;
  try {
    directory = await Directory.pickDirectoryAsync();
  } catch (error) {
    if (isPickerCancelled(error)) return null;
    throw error;
  }

  const exportedAt = new Date();
  const content = serializeBackup(await readBackupData(), exportedAt);

  const file = directory.createFile(backupFileName(exportedAt), "application/json");
  try {
    file.write(content);
  } catch (error) {
    // Do not leave an empty or partial backup behind in the user's folder.
    if (file.exists) file.delete();
    throw error;
  }

  await setSetting("lastBackupAt", String(exportedAt.getTime()));
  return exportedAt;
};

export type PickedBackup = { data: BackupData; summary: BackupSummary };

// Lets the user choose a backup file and validates it fully. Returns null when cancelled.
// Nothing is written to the database here.
export const pickBackup = async (): Promise<PickedBackup | null> => {
  const result = await getDocumentAsync({
    // Some providers (e.g. Drive) label .json files as octet-stream or plain text.
    type: ["application/json", "application/octet-stream", "text/plain"],
    // iOS already hands the app its own copy (in tmp/<bundle>-Inbox); copying it again into
    // the cache would leave that first copy behind. Android returns a content:// URI to the
    // user's original file, so it must be copied to a private file we can safely delete.
    copyToCacheDirectory: Platform.OS !== "ios",
    multiple: false,
  });
  const asset = result.canceled ? undefined : result.assets[0];
  if (!asset) return null;

  const file = new File(asset.uri);
  try {
    const size = asset.size ?? file.info().size ?? 0;
    if (size > MAX_BACKUP_BYTES) throw new BackupError("backupTooLarge");

    const { data, exportedAt } = parseBackup(await file.text());
    return { data, summary: { expensesCount: data.expenses.length, exportedAt } };
  } finally {
    // Remove the app's private copy of the user's data. Only file:// URIs are ours to delete,
    // never a content:// URI pointing at the user's original file.
    if (asset.uri.startsWith("file://") && file.exists) file.delete();
  }
};

const INSERT_EXPENSE = "INSERT INTO expenses (title, amount_cents, date_seconds) VALUES (?, ?, ?)";

// Replaces all expenses and the budget in one exclusive transaction: if any row fails,
// the database is left exactly as it was.
export const restoreBackup = async (data: BackupData): Promise<void> => {
  const db = await getDatabase();
  await db.withExclusiveTransactionAsync(async (txn) => {
    await txn.runAsync("DELETE FROM expenses");

    const statement = await txn.prepareAsync(INSERT_EXPENSE);
    try {
      for (const expense of data.expenses) {
        await statement.executeAsync(expense.title, expense.amountCents, expense.dateSeconds);
      }
    } finally {
      await statement.finalizeAsync();
    }

    if (data.budgetCents === null) {
      await deleteSetting("monthlyBudget", txn);
    } else {
      await setSetting("monthlyBudget", String(data.budgetCents), txn);
    }
  });
};
