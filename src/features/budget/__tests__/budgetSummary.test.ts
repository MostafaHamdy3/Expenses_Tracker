import { getBudgetSummary } from '../utils/budgetSummary';

// April has 30 days; the 10th is a third of the way through.
const april10 = new Date(2026, 3, 10);

describe('getBudgetSummary', () => {
  it('is on track when spending follows the month', () => {
    const summary = getBudgetSummary(3000, 900, april10);
    expect(summary).toMatchObject({
      hasBudget: true,
      remaining: 2100,
      status: 'onTrack',
      ringFill: 70,
      usedPercent: 30,
      daysLeft: 21,
      perDay: 100,
    });
  });

  it('warns when spending runs ahead of the month', () => {
    expect(getBudgetSummary(3000, 1500, april10).status).toBe('spendingFast');
  });

  it('shows a full ring and nothing per day once over budget', () => {
    const summary = getBudgetSummary(1000, 1200, april10);
    expect(summary).toMatchObject({
      status: 'overBudget',
      remaining: -200,
      ringFill: 100,
      perDay: 0,
      usedPercent: 120,
    });
  });

  it('rounds the daily amount down to cents', () => {
    expect(getBudgetSummary(100, 0, april10).perDay).toBe(4.76);
  });

  it('handles no budget', () => {
    expect(getBudgetSummary(0, 0, april10)).toMatchObject({
      hasBudget: false,
      ringFill: 0,
      usedPercent: 0,
    });
  });

  it('counts today as a day left', () => {
    expect(getBudgetSummary(100, 0, new Date(2026, 3, 30)).daysLeft).toBe(1);
  });
});
