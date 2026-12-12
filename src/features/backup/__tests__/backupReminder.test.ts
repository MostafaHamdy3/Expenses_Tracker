import { BACKUP_REMINDER_DAYS, isBackupStale } from '../utils/backupReminder';

const DAY_MS = 24 * 60 * 60 * 1000;
const now = new Date('2026-06-15T12:00:00Z');

describe('isBackupStale', () => {
  it('is stale when there has never been a backup', () => {
    expect(isBackupStale(null, now)).toBe(true);
  });

  it('is fresh up to the reminder threshold', () => {
    const atThreshold = new Date(now.getTime() - BACKUP_REMINDER_DAYS * DAY_MS);
    expect(isBackupStale(atThreshold, now)).toBe(false);
  });

  it('is stale past the reminder threshold', () => {
    const pastThreshold = new Date(now.getTime() - BACKUP_REMINDER_DAYS * DAY_MS - 1);
    expect(isBackupStale(pastThreshold, now)).toBe(true);
  });
});
