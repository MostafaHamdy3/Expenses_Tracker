import type { SQLiteDatabase } from "expo-sqlite";

import { getDatabase } from "./database";

export type SettingKey = "monthlyBudget" | "lastBackupAt";

export const getSetting = async (
  key: SettingKey,
  db?: SQLiteDatabase,
): Promise<string | null> => {
  const executor = db ?? (await getDatabase());
  const row = await executor.getFirstAsync<{ value: string }>(
    "SELECT value FROM settings WHERE key = ?",
    key,
  );
  return row?.value ?? null;
};

export const setSetting = async (
  key: SettingKey,
  value: string,
  db?: SQLiteDatabase,
): Promise<void> => {
  const executor = db ?? (await getDatabase());
  await executor.runAsync(
    "INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
    key,
    value,
  );
};

export const deleteSetting = async (
  key: SettingKey,
  db?: SQLiteDatabase,
): Promise<void> => {
  const executor = db ?? (await getDatabase());
  await executor.runAsync("DELETE FROM settings WHERE key = ?", key);
};
