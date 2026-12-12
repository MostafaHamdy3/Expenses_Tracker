import React, { forwardRef } from 'react';
import { Text, View } from 'react-native';
import { withUniwind } from 'uniwind';
import { BottomSheetTextInput, BottomSheetView } from '@gorhom/bottom-sheet';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import i18n from '@shared/i18n/config';
import { cn } from '@shared/utils/cn';
import { fonts } from '@shared/theme/fonts';
import { useTheme } from '@shared/theme/useTheme';
import { CURRENCY_SYMBOL } from '@shared/utils/utility';
import { Button } from '@shared/components/Button';
import { AppBottomSheet } from '@shared/components/AppBottomSheet';
import type { SheetModalHandle } from '@shared/hooks/useSheetModal';
import { useBudgetForm } from '../hooks/useBudgetForm';

type AddOrUpdateBudgetProps = {
  userBudget: number;
};

const StyledBottomSheetView = withUniwind(BottomSheetView);
const StyledBottomSheetTextInput = withUniwind(BottomSheetTextInput);

const inputStyle = { includeFontPadding: false };
const ltr = { direction: 'ltr' } as const;

const AddOrUpdateBudget = forwardRef<SheetModalHandle, AddOrUpdateBudgetProps>(
  ({ userBudget }, ref) => {
    const { sheetRef, budget, isValid, onChangeBudget, submit, isSaving, canSubmit, isChanged } =
      useBudgetForm(userBudget, ref);
    const { getThemeColor } = useTheme();
    const insets = useSafeAreaInsets();

    return (
      <AppBottomSheet ref={sheetRef} keyboardBehavior="interactive" keyboardBlurBehavior="restore">
        <StyledBottomSheetView className="px-5 pt-2" style={{ paddingBottom: insets.bottom + 20 }}>
          <Text className={`text-center text-[20px] text-mainColor ${fonts.bold}`}>
            {i18n.t('specifyYourBudget')}
          </Text>
          <Text className={`text-center text-[15px] text-placeholderColor ${fonts.regular} mt-1.5`}>
            {i18n.t('specifyDescription')}
          </Text>

          <View
            className={cn(
              'flex-row items-center justify-center mt-6 py-5 rounded-2xl border bg-bgScreen',
              isValid ? 'border-borderColor' : 'border-error500',
            )}
            style={ltr}
          >
            <StyledBottomSheetTextInput
              value={budget}
              onChangeText={onChangeBudget}
              placeholder="0"
              placeholderTextColor={getThemeColor('placeholderColor')}
              selectionColor={getThemeColor('primaryColor')}
              keyboardType="decimal-pad"
              maxLength={9}
              autoFocus
              accessibilityLabel={i18n.t('specifyYourBudget')}
              testID="budget-input"
              className="min-w-16 p-0 text-[40px] font-num-bold text-mainColor text-center"
              style={inputStyle}
            />
            <Text
              className={cn(
                'text-[28px] font-num-bold ms-2',
                budget ? 'text-primaryColor' : 'text-placeholderColor',
              )}
            >
              {CURRENCY_SYMBOL}
            </Text>
          </View>
          {!isValid && (
            <Text className={`text-[13px] text-error500 ${fonts.medium} mt-2 mx-1`}>
              {i18n.t('budgetError')}
            </Text>
          )}

          <Button
            btnText={i18n.t('save')}
            onPress={submit}
            textStyle={`text-[16px] ${fonts.bold}`}
            customStyle={cn('w-full h-13 m-0 mt-5 rounded-2xl', !isChanged && 'opacity-50')}
            isLoading={isSaving}
            disabled={!canSubmit}
            testID="budget-save"
          />
        </StyledBottomSheetView>
      </AppBottomSheet>
    );
  },
);

AddOrUpdateBudget.displayName = 'AddOrUpdateBudget';

export default AddOrUpdateBudget;
