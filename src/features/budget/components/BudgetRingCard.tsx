import React from 'react';
import { Text, View } from 'react-native';
import { AnimatedCircularProgress } from 'react-native-circular-progress';

import i18n from '@shared/i18n/config';
import { cn } from '@shared/utils/cn';
import { fonts } from '@shared/theme/fonts';
import { useTheme } from '@shared/theme/useTheme';
import { formatMoney } from '@shared/utils/utility';
import { statusColor, statusText } from '../data/budgetStatus';
import type { BudgetSummary } from '../utils/budgetSummary';
import { card } from './styles';

type BudgetRingCardProps = {
  budget: number;
  summary: BudgetSummary;
};

// The remaining-money ring with the budget status under it.
export const BudgetRingCard = ({ budget, summary }: BudgetRingCardProps) => {
  const { getThemeColor } = useTheme();
  const { status, remaining, ringFill, usedPercent } = summary;
  const isOver = status === 'overBudget';
  const color = getThemeColor(statusColor[status]);

  return (
    <View className={`${card} items-center px-4 pt-6 pb-5`}>
      <AnimatedCircularProgress
        size={200}
        width={14}
        backgroundWidth={14}
        fill={ringFill}
        rotation={0}
        lineCap="round"
        duration={700}
        tintColor={color}
        backgroundColor={getThemeColor('borderColor')}
      >
        {() => (
          <View className="items-center px-6">
            <Text
              className={cn(
                'text-[30px] font-num-bold',
                isOver ? 'text-error500' : 'text-mainColor',
              )}
              numberOfLines={1}
              adjustsFontSizeToFit
            >
              {formatMoney(Math.abs(remaining))}
            </Text>
            <Text className={`text-[14px] text-placeholderColor text-center ${fonts.medium} mt-1`}>
              {i18n.t(isOver ? 'overBy' : 'left', { amount: formatMoney(budget) })}
            </Text>
          </View>
        )}
      </AnimatedCircularProgress>

      <View className="flex-row items-center gap-2 mt-5">
        <View className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
        <Text className={cn(`text-[15px] ${fonts.medium}`, statusText[status])}>
          {i18n.t(status)}
        </Text>
      </View>
      <Text className={`text-[13px] text-placeholderColor ${fonts.regular} mt-1`}>
        {i18n.t('usedPercent', { percent: usedPercent })}
      </Text>
    </View>
  );
};
