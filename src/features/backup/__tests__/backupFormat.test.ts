import {
  EXPENSE_TITLE_MAX_LENGTH,
  MAX_AMOUNT_CENTS,
  MAX_DATE_SECONDS,
} from '@shared/db/schema';

import { BackupError, type BackupData } from '../types/backup';
import {
  BACKUP_FORMAT,
  BACKUP_VERSION,
  MAX_BACKUP_BYTES,
  parseBackup,
  serializeBackup,
} from '../utils/backupFormat';

const exportedAt = new Date('2026-01-02T03:04:05.000Z');
const data: BackupData = {
  expenses: [
    { title: 'Coffee', amountCents: 450, dateSeconds: 1_767_225_600 },
    { title: 'Rent', amountCents: 120_000, dateSeconds: 1_767_312_000 },
  ],
  budgetCents: 500_000,
};

const fileWith = (overrides: Record<string, unknown>) =>
  JSON.stringify({
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    exportedAt: exportedAt.toISOString(),
    data,
    ...overrides,
  });

const withExpense = (expense: Record<string, unknown>) =>
  fileWith({ data: { expenses: [expense], budgetCents: null } });

const expectCode = (text: string, code: BackupError['code']) => {
  try {
    parseBackup(text);
  } catch (error) {
    expect(error).toBeInstanceOf(BackupError);
    expect((error as BackupError).code).toBe(code);
    return;
  }
  throw new Error(`expected BackupError(${code})`);
};

describe('backup format', () => {
  it('round-trips serialized data', () => {
    expect(parseBackup(serializeBackup(data, exportedAt))).toEqual({ data, exportedAt });
  });

  it('accepts a missing budget as null', () => {
    const text = fileWith({ data: { expenses: [] } });
    expect(parseBackup(text).data).toEqual({ expenses: [], budgetCents: null });
  });

  it('trims titles and drops unknown fields', () => {
    const text = withExpense({
      title: '  Lunch  ',
      amountCents: 100,
      dateSeconds: 0,
      id: 'local-id',
      __proto__: { polluted: true },
    });
    expect(parseBackup(text).data.expenses).toEqual([
      { title: 'Lunch', amountCents: 100, dateSeconds: 0 },
    ]);
  });

  it.each([
    ['not JSON', '{oops'],
    ['an array', '[]'],
    ['a wrong format tag', fileWith({ format: 'something-else' })],
    ['a missing data object', fileWith({ data: undefined })],
    ['a non-integer version', fileWith({ version: 1.5 })],
    ['an invalid export date', fileWith({ exportedAt: 'yesterday' })],
    ['expenses that are not an array', fileWith({ data: { expenses: {} } })],
    ['an empty title', withExpense({ title: '   ', amountCents: 1, dateSeconds: 0 })],
    [
      'a too-long title',
      withExpense({
        title: 'x'.repeat(EXPENSE_TITLE_MAX_LENGTH + 1),
        amountCents: 1,
        dateSeconds: 0,
      }),
    ],
    ['a zero amount', withExpense({ title: 'a', amountCents: 0, dateSeconds: 0 })],
    ['a fractional amount', withExpense({ title: 'a', amountCents: 1.5, dateSeconds: 0 })],
    [
      'an amount over the limit',
      withExpense({ title: 'a', amountCents: MAX_AMOUNT_CENTS + 1, dateSeconds: 0 }),
    ],
    ['a negative date', withExpense({ title: 'a', amountCents: 1, dateSeconds: -1 })],
    [
      'a date past the limit',
      withExpense({ title: 'a', amountCents: 1, dateSeconds: MAX_DATE_SECONDS + 1 }),
    ],
    ['an amount as a string', withExpense({ title: 'a', amountCents: '1', dateSeconds: 0 })],
    ['an invalid budget', fileWith({ data: { expenses: [], budgetCents: -5 } })],
  ])('rejects %s', (_label, text) => {
    expectCode(text, 'backupInvalidFile');
  });

  it('rejects a file from a newer app version', () => {
    expectCode(fileWith({ version: BACKUP_VERSION + 1 }), 'backupNewerVersion');
  });

  it('rejects a file over the size cap before parsing it', () => {
    expectCode(' '.repeat(MAX_BACKUP_BYTES + 1), 'backupTooLarge');
  });
});
