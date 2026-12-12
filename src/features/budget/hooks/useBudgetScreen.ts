import { useRef } from 'react';
import { useNavigation } from '@react-navigation/native';

import i18n from '@shared/i18n/config';
import { formatLocalizedDate } from '@shared/utils/date';
import { formatMoney } from '@shared/utils/utility';
import type { SheetModalHandle } from '@shared/hooks/useSheetModal';
import type { RootNavigation } from '@app/navigation/types';
import { useExpensesTotal } from '@features/expenses';
import { getBudgetSummary } from '../utils/budgetSummary';
import { useBudget } from './useBudgetQueries';

// Screen state for the monthly budget: the numbers to show and the budget sheet.
export const useBudgetScreen = () => {
  const navigation = useNavigation<RootNavigation>();
  const { data: budget = 0, isPending } = useBudget();
  const { data: spent = 0 } = useExpensesTotal('month');
  const budgetSheetRef = useRef<SheetModalHandle>(null);

  const today = new Date();
  const summary = getBudgetSummary(budget, spent, today);

  const openBudgetSheet = () => {
    budgetSheetRef.current?.present();
  };

  const goToExpenses = () => {
    navigation.navigate('ExpensesOverview', { screen: 'Expenses' });
  };

  return {
    isPending,
    budget,
    summary,
    monthLabel: formatLocalizedDate(today, { month: 'long', year: 'numeric' }),
    daysLeftLabel:
      summary.daysLeft === 1 ? i18n.t('dayLeft') : i18n.t('daysLeft', { count: summary.daysLeft }),
    budgetLabel: formatMoney(budget),
    spentLabel: formatMoney(spent),
    perDayLabel: formatMoney(summary.perDay),
    budgetSheetRef,
    openBudgetSheet,
    goToExpenses,
  };
};
