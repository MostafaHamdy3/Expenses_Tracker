import { openDatabaseAsync, type SQLiteDatabase } from "expo-sqlite";

import { MIGRATIONS, SCHEMA_VERSION } from "./schema";

const DATABASE_NAME = "expense-tracker.db";

let databasePromise: Promise<SQLiteDatabase> | null = null;

const migrate = async (db: SQLiteDatabase) => {
  const row = await db.getFirstAsync<{ user_version: number }>(
    "PRAGMA user_version",
  );
  const currentVersion = row?.user_version ?? 0;

  // A newer schema means the app was downgraded; refuse instead of corrupting data.
  if (currentVersion > SCHEMA_VERSION) {
    throw new Error("databaseTooNew");
  }

  for (let version = currentVersion; version < SCHEMA_VERSION; version++) {
    // Each step is atomic: either the whole migration and its version bump land, or nothing does.
    await db.withTransactionAsync(async () => {
      await db.execAsync(MIGRATIONS[version]);
      await db.execAsync(`PRAGMA user_version = ${version + 1}`);
    });
  }
};

const openAndMigrate = async (): Promise<SQLiteDatabase> => {
  const db = await openDatabaseAsync(DATABASE_NAME);
  try {
    await db.execAsync("PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;");
    await migrate(db);
    return db;
  } catch (error) {
    await db.closeAsync();
    throw error;
  }
};

// Opens the database once and runs pending migrations before anyone can query it.
export const getDatabase = (): Promise<SQLiteDatabase> => {
  if (!databasePromise) {
    databasePromise = openAndMigrate().catch((error: unknown) => {
      // Let the next call retry instead of caching the failure forever.
      databasePromise = null;
      throw error;
    });
  }
  return databasePromise;
};
