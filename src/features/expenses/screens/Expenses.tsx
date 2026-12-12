import React from 'react';
import { Text, View } from 'react-native';

import i18n from '@shared/i18n/config';
import { NavigationHeader } from '@shared/components/NavigationHeader';
import { Indicator } from '@shared/components/Indicator';
import { ExpensesOutput } from '../components/ExpensesOutput';
import { PeriodFilters } from '../components/PeriodFilters';
import { useExpensesScreen } from '../hooks/useExpensesScreen';

export const Expenses = () => {
  const {
    period,
    setPeriod,
    expenses,
    isPending,
    totalLabel,
    emptyTextKey,
    refreshing,
    onRefresh,
    onEndReached,
    isLoadingMore,
  } = useExpensesScreen();

  return (
    <View className="flex-1 bg-bgScreen">
      <NavigationHeader title={i18n.t('Expenses')} />
      <View className="flex-row justify-between items-center mx-4 mt-4 mb-2 gap-2">
        <PeriodFilters selected={period} onSelect={setPeriod} />
        <Text className="text-[18px] font-num-bold text-primaryColor">{totalLabel}</Text>
      </View>
      {isPending ? (
        <Indicator customStyle="mb-[20%]" />
      ) : (
        <ExpensesOutput
          expenses={expenses}
          fallBackText={i18n.t(emptyTextKey)}
          refreshing={refreshing}
          onRefresh={onRefresh}
          onEndReached={onEndReached}
          isLoadingMore={isLoadingMore}
        />
      )}
    </View>
  );
};
