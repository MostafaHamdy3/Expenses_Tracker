// Turns raw keyboard input into a money string: "," or "٫" become ".", anything that is not a
// digit or a dot is dropped, and at most one dot with up to 2 decimals is accepted.
// Returns null when the input cannot be part of a valid amount, so the caller keeps the old value.
export const normalizeAmountInput = (value: string): string | null => {
  const normalized = value.replace(/[,٫]/g, '.').replace(/[^0-9.]/g, '');
  return /^\d*\.?\d{0,2}$/.test(normalized) ? normalized : null;
};

// A positive, finite amount parsed from a normalized string, or null.
export const parseAmount = (value: string): number | null => {
  const amount = parseFloat(value);
  return Number.isFinite(amount) && amount > 0 ? amount : null;
};
