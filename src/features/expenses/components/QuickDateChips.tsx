import React from 'react';
import { View } from 'react-native';

import i18n from '@shared/i18n/config';
import { Chip } from '@shared/components/Chip';
import type { QuickDate } from '../hooks/useExpenseForm';

type QuickDateChipsProps = {
  quickDates: QuickDate[];
  selectedDate: string;
  onSelect: (date: string) => void;
  onPickDate: () => void;
};

// Today / yesterday shortcuts plus a chip that opens the date picker for any other day.
export const QuickDateChips = ({
  quickDates,
  selectedDate,
  onSelect,
  onPickDate,
}: QuickDateChipsProps) => {
  const isCustomDate = !quickDates.some(({ value }) => value === selectedDate);

  return (
    <View className="flex-row flex-wrap gap-2 mt-3">
      {quickDates.map(({ label, value }) => (
        <Chip
          key={label}
          label={i18n.t(label)}
          selected={value === selectedDate}
          onPress={() => onSelect(value)}
          testID={`expense-quick-date-${label}`}
        />
      ))}
      <Chip
        label={i18n.t('pickDate')}
        selected={isCustomDate}
        onPress={onPickDate}
        testID="expense-pick-date"
      />
    </View>
  );
};
