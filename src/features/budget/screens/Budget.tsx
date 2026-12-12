import React from 'react';
import { ScrollView, Text, View } from 'react-native';

import i18n from '@shared/i18n/config';
import { fonts } from '@shared/theme/fonts';
import { NavigationHeader } from '@shared/components/NavigationHeader';
import { Button } from '@shared/components/Button';
import { Indicator } from '@shared/components/Indicator';
import Banknote from '@assets/svgs/banknote-arrow-down.svg';
import Coins from '@assets/svgs/hand-coins.svg';
import TrendingUp from '@assets/svgs/trending-up.svg';
import AddOrUpdateBudget from '../components/AddOrUpdateBudget';
import { BudgetEmptyState } from '../components/BudgetEmptyState';
import { BudgetRingCard } from '../components/BudgetRingCard';
import { StatTile } from '../components/StatTile';
import { useBudgetScreen } from '../hooks/useBudgetScreen';

const Budget = () => {
  const {
    isPending,
    budget,
    summary,
    monthLabel,
    daysLeftLabel,
    budgetLabel,
    spentLabel,
    perDayLabel,
    budgetSheetRef,
    openBudgetSheet,
    goToExpenses,
  } = useBudgetScreen();

  return (
    <View className="flex-1 bg-bgScreen">
      <NavigationHeader title={i18n.t('Budget')} />
      <AddOrUpdateBudget ref={budgetSheetRef} userBudget={budget} />

      {isPending ? (
        <Indicator />
      ) : (
        <>
          <ScrollView className="flex-1" contentContainerClassName="px-4 pt-5 pb-6">
            <View className="flex-row items-end justify-between mb-4 mx-1">
              <Text className={`text-[22px] text-mainColor ${fonts.bold}`}>{monthLabel}</Text>
              <Text className={`text-[14px] text-placeholderColor ${fonts.medium} mb-1`}>
                {daysLeftLabel}
              </Text>
            </View>

            {summary.hasBudget ? (
              <>
                <BudgetRingCard budget={budget} summary={summary} />
                <View className="gap-3 mt-4">
                  <StatTile
                    Icon={Banknote}
                    label={i18n.t('Budget')}
                    value={budgetLabel}
                    onPress={openBudgetSheet}
                    testID="budget-edit"
                  />
                  <StatTile Icon={Coins} label={i18n.t('spent')} value={spentLabel} />
                  <StatTile Icon={TrendingUp} label={i18n.t('perDay')} value={perDayLabel} />
                </View>
              </>
            ) : (
              <BudgetEmptyState onSetBudget={openBudgetSheet} />
            )}
          </ScrollView>

          {summary.hasBudget && (
            <View className="px-4 pt-3 pb-4">
              <Button
                btnText={i18n.t('expensesDetails')}
                onPress={goToExpenses}
                customStyle="w-full h-13 m-0 rounded-2xl bg-bgContainer border border-borderColor"
                textStyle={`text-[16px] text-mainColor ${fonts.medium}`}
                testID="budget-expenses-details"
              />
            </View>
          )}
        </>
      )}
    </View>
  );
};

export default Budget;
