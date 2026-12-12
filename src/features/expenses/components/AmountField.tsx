import React, { useRef, useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';

import i18n from '@shared/i18n/config';
import { cn } from '@shared/utils/cn';
import { fonts } from '@shared/theme/fonts';
import { CURRENCY_SYMBOL } from '@shared/utils/utility';
import { card, errorText } from './formStyles';

type AmountFieldProps = {
  value: string;
  onChangeText: (text: string) => void;
  isValid: boolean;
};

const inputStyle = { includeFontPadding: false };
const ltr = { direction: 'ltr' } as const;

// The large amount input at the top of the expense form; the whole card focuses the input.
export const AmountField = ({ value, onChangeText, isValid }: AmountFieldProps) => {
  const inputRef = useRef<TextInput>(null);
  const [focused, setFocused] = useState<boolean>(false);

  return (
    <>
      <Pressable
        onPress={() => inputRef.current?.focus()}
        className={cn(
          `${card} items-center py-7 px-4`,
          focused && 'border-primaryColor',
          !isValid && 'border-error500',
        )}
      >
        <Text className={`text-[13px] text-placeholderColor ${fonts.medium} mb-2`}>
          {i18n.t('amount')}
        </Text>
        <View className="flex-row items-center justify-center" style={ltr}>
          <TextInput
            ref={inputRef}
            value={value}
            onChangeText={onChangeText}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="0.00"
            placeholderTextColorClassName="accent-placeholderColor"
            selectionColorClassName="accent-primaryColor"
            keyboardType="decimal-pad"
            maxLength={9}
            accessibilityLabel={i18n.t('amount')}
            testID="expense-amount-input"
            className="min-w-20 p-0 text-[44px] font-num-bold text-mainColor text-center"
            style={inputStyle}
          />
          <Text
            className={cn(
              'text-[30px] font-num-bold ms-2',
              value ? 'text-primaryColor' : 'text-placeholderColor',
            )}
          >
            {CURRENCY_SYMBOL}
          </Text>
        </View>
      </Pressable>
      {!isValid && <Text className={errorText}>{i18n.t('amountError')}</Text>}
    </>
  );
};
