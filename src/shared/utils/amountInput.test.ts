import { normalizeAmountInput, parseAmount } from './amountInput';

describe('normalizeAmountInput', () => {
  it('keeps digits and a single dot', () => {
    expect(normalizeAmountInput('12.5')).toBe('12.5');
    expect(normalizeAmountInput('')).toBe('');
  });

  it('accepts "," and "٫" as decimal separators', () => {
    expect(normalizeAmountInput('3,25')).toBe('3.25');
    expect(normalizeAmountInput('3٫25')).toBe('3.25');
  });

  it('drops characters that are not digits or dots', () => {
    expect(normalizeAmountInput('1 000a')).toBe('1000');
  });

  it('rejects a second dot or a third decimal', () => {
    expect(normalizeAmountInput('1.2.3')).toBeNull();
    expect(normalizeAmountInput('1.234')).toBeNull();
  });
});

describe('parseAmount', () => {
  it('returns a positive amount', () => {
    expect(parseAmount('12.5')).toBe(12.5);
  });

  it('returns null for empty, zero or invalid input', () => {
    expect(parseAmount('')).toBeNull();
    expect(parseAmount('0')).toBeNull();
    expect(parseAmount('.')).toBeNull();
  });
});
