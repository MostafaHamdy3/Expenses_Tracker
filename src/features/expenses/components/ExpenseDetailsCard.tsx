import React from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';

import i18n from '@shared/i18n/config';
import { isRTL } from '@shared/i18n/resources';
import { cn } from '@shared/utils/cn';
import { fonts } from '@shared/theme/fonts';
import { useTheme } from '@shared/theme/useTheme';
import { EXPENSE_TITLE_MAX_LENGTH } from '@shared/db/schema';
import Pen from '@assets/svgs/square-pen.svg';
import CalendarDays from '@assets/svgs/calendar-days.svg';
import ChevronRight from '@assets/svgs/chevron-right.svg';
import { card, errorText } from './formStyles';

type ExpenseDetailsCardProps = {
  title: string;
  onChangeTitle: (text: string) => void;
  titleIsValid: boolean;
  dateLabel: string;
  onPressDate: () => void;
};

const chevronStyle = { transform: [{ rotate: isRTL() ? '180deg' : '0deg' }] };

// Title input and the selected date row of the expense form.
export const ExpenseDetailsCard = ({
  title,
  onChangeTitle,
  titleIsValid,
  dateLabel,
  onPressDate,
}: ExpenseDetailsCardProps) => {
  const { getThemeColor } = useTheme();

  return (
    <>
      <View className={cn(`${card} mt-4 overflow-hidden`, !titleIsValid && 'border-error500')}>
        <View className="flex-row items-center gap-3 px-4">
          <Pen
            width={20}
            height={20}
            color={getThemeColor(titleIsValid ? 'placeholderColor' : 'error500')}
          />
          <TextInput
            value={title}
            onChangeText={onChangeTitle}
            placeholder={i18n.t('titlePlaceholder')}
            placeholderTextColorClassName="accent-placeholderColor"
            selectionColorClassName="accent-primaryColor"
            maxLength={EXPENSE_TITLE_MAX_LENGTH}
            returnKeyType="done"
            accessibilityLabel={i18n.t('titlePlaceholder')}
            testID="expense-title-input"
            className={`flex-1 py-4 text-[16px] text-mainColor text-start ${fonts.medium}`}
          />
          {title.length > 0 && (
            <Text className="text-[12px] text-placeholderColor font-num-medium">
              {title.length}/{EXPENSE_TITLE_MAX_LENGTH}
            </Text>
          )}
        </View>

        <View className="h-px bg-borderColor mx-4" />

        <TouchableOpacity
          className="flex-row items-center gap-3 px-4 py-4"
          activeOpacity={0.7}
          onPress={onPressDate}
          accessibilityRole="button"
          accessibilityLabel={dateLabel}
          testID="expense-date-row"
        >
          <CalendarDays width={20} height={20} color={getThemeColor('placeholderColor')} />
          <Text className={`flex-1 text-[16px] text-mainColor text-start ${fonts.medium}`}>
            {dateLabel}
          </Text>
          <ChevronRight
            width={18}
            height={18}
            color={getThemeColor('placeholderColor')}
            style={chevronStyle}
          />
        </TouchableOpacity>
      </View>
      {!titleIsValid && <Text className={errorText}>{i18n.t('titleError')}</Text>}
    </>
  );
};
