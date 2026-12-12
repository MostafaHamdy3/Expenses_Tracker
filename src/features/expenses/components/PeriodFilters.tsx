import React from 'react';
import { View } from 'react-native';

import i18n from '@shared/i18n/config';
import { Chip } from '@shared/components/Chip';
import type { ExpensesPeriod } from '@shared/utils/utility';
import { PERIOD_FILTERS } from '../data/periodFilters';

type PeriodFiltersProps = {
  selected: ExpensesPeriod;
  onSelect: (period: ExpensesPeriod) => void;
};

export const PeriodFilters = ({ selected, onSelect }: PeriodFiltersProps) => (
  <View className="flex-row gap-1.5">
    {PERIOD_FILTERS.map(({ period, label }) => (
      <Chip
        key={period}
        label={i18n.t(label)}
        selected={period === selected}
        onPress={() => onSelect(period)}
        customStyle="px-3 py-1.5 rounded-2xl"
        textStyle="text-[13px]"
        testID={`expenses-filter-${period}`}
      />
    ))}
  </View>
);
