import { useState } from 'react';
import { type RouteProp, useNavigation, useRoute } from '@react-navigation/native';

import type {
  ExpensesOverviewParamList,
  RootNavigation,
  RootStackParamList,
} from '@app/navigation/types';
import type { Expense } from '../types/expense';
import { getFormattedDate } from '@shared/utils/utility';
import { formatDisplayDate, toLocalDate } from '../utils/expenseDate';
import { useExpenseForm } from './useExpenseForm';
import { useAddExpense, useDeleteExpense, useUpdateExpense } from './useExpensesQueries';

type ManageExpenseRouteProp =
  | RouteProp<RootStackParamList, 'ManageExpense'>
  | RouteProp<ExpensesOverviewParamList, 'AddExpenses'>;

// Screen state for adding (tab) or editing (stack, with route data) an expense.
export const useManageExpenseScreen = () => {
  const navigation = useNavigation<RootNavigation>();
  const route = useRoute<ManageExpenseRouteProp>();
  const expense = (route.params as { data?: Expense } | undefined)?.data;
  const isEdit = !!expense;

  const form = useExpenseForm(expense);
  const addExpense = useAddExpense();
  const updateExpense = useUpdateExpense();
  const deleteExpense = useDeleteExpense();

  const [isDatePickerVisible, setDatePickerVisible] = useState<boolean>(false);
  const [isDeleteConfirmVisible, setDeleteConfirmVisible] = useState<boolean>(false);

  const isSaving = addExpense.isPending || updateExpense.isPending;

  const submit = async () => {
    const input = form.validate();
    if (!input) return;

    try {
      if (expense) {
        await updateExpense.mutateAsync({ id: expense.id, data: input });
      } else {
        await addExpense.mutateAsync(input);
      }
      form.reset();
      navigation.navigate('ExpensesOverview', { screen: 'Expenses' });
    } catch (err) {
      if (__DEV__) console.warn(expense ? 'updateExpense failed' : 'addExpense failed', err);
    }
  };

  const confirmDelete = async () => {
    if (!expense) return;
    try {
      await deleteExpense.mutateAsync(expense.id);
      setDeleteConfirmVisible(false);
      navigation.goBack();
    } catch (err) {
      if (__DEV__) console.warn('deleteExpense failed', err);
    }
  };

  const onDatePicked = (date: Date) => {
    form.setDate(getFormattedDate(date.getTime() / 1000));
    setDatePickerVisible(false);
  };

  return {
    isEdit,
    form,
    dateLabel: formatDisplayDate(form.values.date),
    pickerDate: toLocalDate(form.values.date),
    isDatePickerVisible,
    openDatePicker: () => setDatePickerVisible(true),
    closeDatePicker: () => setDatePickerVisible(false),
    onDatePicked,
    isDeleteConfirmVisible,
    openDeleteConfirm: () => setDeleteConfirmVisible(true),
    closeDeleteConfirm: () => setDeleteConfirmVisible(false),
    confirmDelete,
    isDeleting: deleteExpense.isPending,
    submit,
    isSaving,
    canSubmit: form.isChanged && !isSaving,
  };
};
