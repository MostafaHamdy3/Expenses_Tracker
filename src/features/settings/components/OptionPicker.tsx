import React, { forwardRef } from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { BottomSheetView } from '@gorhom/bottom-sheet';
import { withUniwind } from 'uniwind';

import { cn } from '@shared/utils/cn';
import { fonts } from '@shared/theme/fonts';
import { useTheme } from '@shared/theme/useTheme';
import { AppBottomSheet } from '@shared/components/AppBottomSheet';
import { type SheetModalHandle, useSheetModal } from '@shared/hooks/useSheetModal';
import Check from '@assets/svgs/check.svg';

export type PickerOption<T extends string> = { value: T; label: () => string };

type OptionPickerProps<T extends string> = {
  title: string;
  options: PickerOption<T>[];
  selected: T;
  onSelect: (value: T) => void;
};

const StyledBottomSheetView = withUniwind(BottomSheetView);

// A bottom sheet with a single-choice list of options.
const OptionPicker = forwardRef(function OptionPicker<T extends string>(
  { title, options, selected, onSelect }: OptionPickerProps<T>,
  ref: React.ForwardedRef<SheetModalHandle>,
) {
  const { sheetRef, dismiss } = useSheetModal(ref);
  const { getThemeColor } = useTheme();

  const selectHandler = (value: T) => {
    dismiss();
    onSelect(value);
  };

  return (
    <AppBottomSheet ref={sheetRef}>
      <StyledBottomSheetView className="px-5 pb-8 gap-2">
        <Text className={`text-center text-[20px] text-mainColor ${fonts.medium} mb-2`}>
          {title}
        </Text>
        {options.map(({ value, label }) => {
          const isSelected = value === selected;
          return (
            <TouchableOpacity
              key={value}
              className={cn(
                'flex-row justify-between items-center py-3.5 px-4 border border-borderColor rounded-xl',
                isSelected && 'border-primaryColor',
              )}
              onPress={() => selectHandler(value)}
              activeOpacity={0.7}
              accessibilityRole="button"
              accessibilityLabel={label()}
              accessibilityState={{ selected: isSelected }}
              testID={`option-${value}`}
            >
              <Text className={`text-[16px] text-mainColor ${fonts.medium}`}>{label()}</Text>
              {isSelected && <Check width={20} height={20} color={getThemeColor('primaryColor')} />}
            </TouchableOpacity>
          );
        })}
      </StyledBottomSheetView>
    </AppBottomSheet>
  );
}) as <T extends string>(
  props: OptionPickerProps<T> & { ref?: React.Ref<SheetModalHandle> },
) => React.ReactElement;

export default OptionPicker;
