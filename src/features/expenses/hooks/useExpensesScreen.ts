import { useState } from 'react';

import { type ExpensesPeriod, formatCompactMoney } from '@shared/utils/utility';
import { getEmptyTextKey } from '../data/periodFilters';
import { useExpenses, useExpensesTotal } from './useExpensesQueries';

// Screen state for the expenses list: the period filter, the total, refresh and pagination.
export const useExpensesScreen = () => {
  const [period, setPeriod] = useState<ExpensesPeriod>('all');
  const [refreshing, setRefreshing] = useState<boolean>(false);

  const { expenses, isPending, refetch, hasNextPage, fetchNextPage, isFetchingNextPage } =
    useExpenses(period);
  const { data: total = 0, refetch: refetchTotal } = useExpensesTotal(period);

  const onRefresh = async () => {
    setRefreshing(true);
    await Promise.all([refetch(), refetchTotal()]);
    setRefreshing(false);
  };

  const onEndReached = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  return {
    period,
    setPeriod,
    expenses,
    isPending,
    totalLabel: formatCompactMoney(+total),
    emptyTextKey: getEmptyTextKey(period),
    refreshing,
    onRefresh,
    onEndReached,
    isLoadingMore: isFetchingNextPage,
  };
};
