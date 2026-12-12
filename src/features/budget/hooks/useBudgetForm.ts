import { type Ref, useCallback, useState } from 'react';

import { type SheetModalHandle, useSheetModal } from '@shared/hooks/useSheetModal';
import { normalizeAmountInput, parseAmount } from '@shared/utils/amountInput';
import { useSaveBudget } from './useBudgetQueries';

// State of the budget sheet: the typed amount, its validation and saving.
export const useBudgetForm = (userBudget: number, ref: Ref<SheetModalHandle>) => {
  const { mutateAsync: saveBudget, isPending: isSaving } = useSaveBudget();
  const [budget, setBudget] = useState<string>('');
  const [isValid, setIsValid] = useState<boolean>(true);

  // Start from the saved budget each time the sheet opens.
  const resetForm = useCallback(() => {
    setBudget(userBudget > 0 ? String(userBudget) : '');
    setIsValid(true);
  }, [userBudget]);

  const { sheetRef, dismiss } = useSheetModal(ref, resetForm);

  const onChangeBudget = (text: string) => {
    const normalized = normalizeAmountInput(text);
    if (normalized === null) return;
    setBudget(normalized);
    setIsValid(true);
  };

  const submit = async () => {
    const amount = parseAmount(budget);
    if (amount === null) {
      setIsValid(false);
      return;
    }
    try {
      await saveBudget(amount);
      dismiss();
    } catch (err) {
      if (__DEV__) console.warn('saveUserBudget failed', err);
    }
  };

  const isChanged = parseFloat(budget) !== userBudget;

  return {
    sheetRef,
    budget,
    isValid,
    onChangeBudget,
    submit,
    isSaving,
    canSubmit: isChanged && !isSaving,
    isChanged,
  };
};
