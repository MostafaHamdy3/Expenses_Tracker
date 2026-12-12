// Remind the user to back up when the last export is older than this.
export const BACKUP_REMINDER_DAYS = 14;

const DAY_MS = 24 * 60 * 60 * 1000;

export const isBackupStale = (lastBackupAt: Date | null, now: Date = new Date()): boolean =>
  !lastBackupAt || now.getTime() - lastBackupAt.getTime() > BACKUP_REMINDER_DAYS * DAY_MS;
