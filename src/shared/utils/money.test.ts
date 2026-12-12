import { fromCents, toCents } from './money';

describe('money', () => {
  it('converts amounts to integer cents, rounding float noise', () => {
    expect(toCents(12.34)).toBe(1234);
    expect(toCents(0.1 + 0.2)).toBe(30);
    expect(toCents(19.999)).toBe(2000);
  });

  it('converts cents back to amounts', () => {
    expect(fromCents(1234)).toBe(12.34);
    expect(fromCents(0)).toBe(0);
  });
});
