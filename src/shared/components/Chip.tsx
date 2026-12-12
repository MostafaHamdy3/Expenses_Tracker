import React from 'react';
import { Text, TouchableOpacity } from 'react-native';

import { cn } from '@shared/utils/cn';
import { fonts } from '@shared/theme/fonts';

type ChipProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
  customStyle?: string;
  textStyle?: string;
  testID?: string;
};

// A pill-shaped toggle used for filters and quick choices.
export const Chip = ({ label, selected, onPress, customStyle, textStyle, testID }: ChipProps) => (
  <TouchableOpacity
    activeOpacity={0.7}
    onPress={onPress}
    className={cn(
      'px-4 py-2 rounded-full border',
      selected ? 'bg-primaryColor border-primaryColor' : 'bg-bgContainer border-borderColor',
      customStyle,
    )}
    accessibilityRole="button"
    accessibilityLabel={label}
    accessibilityState={{ selected }}
    testID={testID}
  >
    <Text
      className={cn(
        `text-[14px] ${fonts.medium}`,
        selected ? 'text-white' : 'text-mainColor',
        textStyle,
      )}
    >
      {label}
    </Text>
  </TouchableOpacity>
);
