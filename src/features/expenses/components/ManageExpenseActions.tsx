import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import i18n from '@shared/i18n/config';
import { cn } from '@shared/utils/cn';
import { fonts } from '@shared/theme/fonts';
import { useTheme } from '@shared/theme/useTheme';
import { Button } from '@shared/components/Button';
import Trash from '@assets/svgs/trash-2.svg';

type ManageExpenseActionsProps = {
  isEdit: boolean;
  canSubmit: boolean;
  isSaving: boolean;
  onSubmit: () => void;
  onDelete: () => void;
};

// Save button (and delete link when editing), pinned above the keyboard / tab bar.
export const ManageExpenseActions = ({
  isEdit,
  canSubmit,
  isSaving,
  onSubmit,
  onDelete,
}: ManageExpenseActionsProps) => {
  const { getThemeColor } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    // The add form sits above the tab bar; the edit screen has no tab bar, so it needs the inset.
    <View
      className="px-4 pt-3 pb-4"
      style={isEdit ? { paddingBottom: insets.bottom + 16 } : undefined}
    >
      <Button
        btnText={isEdit ? i18n.t('update') : i18n.t('add')}
        onPress={onSubmit}
        disabled={!canSubmit}
        isLoading={isSaving}
        customStyle={cn('w-full h-13 m-0 rounded-2xl', !canSubmit && !isSaving && 'opacity-50')}
        textStyle={`text-[16px] ${fonts.bold}`}
        testID="expense-submit"
      />
      {isEdit && (
        <TouchableOpacity
          className="flex-row items-center justify-center gap-2 mt-2 py-3"
          activeOpacity={0.7}
          onPress={onDelete}
          accessibilityRole="button"
          accessibilityLabel={i18n.t('deleteExpense')}
          testID="expense-delete"
        >
          <Trash width={18} height={18} color={getThemeColor('error500')} />
          <Text className={`text-[15px] text-error500 ${fonts.medium}`}>
            {i18n.t('deleteExpense')}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};
