import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';

import i18n from '@shared/i18n/config';
import { NavigationHeader } from '@shared/components/NavigationHeader';
import { ConfirmModal } from '@shared/components/ConfirmModal';
import { AmountField } from '../components/AmountField';
import { ExpenseDetailsCard } from '../components/ExpenseDetailsCard';
import { QuickDateChips } from '../components/QuickDateChips';
import { ManageExpenseActions } from '../components/ManageExpenseActions';
import { useManageExpenseScreen } from '../hooks/useManageExpenseScreen';

const keyboardBehavior = Platform.OS === 'ios' ? 'padding' : undefined;

export const ManageExpense = () => {
  const {
    isEdit,
    form,
    dateLabel,
    pickerDate,
    isDatePickerVisible,
    openDatePicker,
    closeDatePicker,
    onDatePicked,
    isDeleteConfirmVisible,
    openDeleteConfirm,
    closeDeleteConfirm,
    confirmDelete,
    isDeleting,
    submit,
    isSaving,
    canSubmit,
  } = useManageExpenseScreen();

  return (
    <View className="flex-1 bg-bgScreen">
      <NavigationHeader
        title={isEdit ? i18n.t('editExpense') : i18n.t('addExpense')}
        showArrow={isEdit}
      />
      <ConfirmModal
        showModal={isDeleteConfirmVisible}
        closeModal={closeDeleteConfirm}
        title={i18n.t('confirmDelete')}
        isLoading={isDeleting}
        confirm={confirmDelete}
      />
      <DateTimePickerModal
        isVisible={isDatePickerVisible}
        mode="date"
        date={pickerDate}
        onConfirm={onDatePicked}
        onCancel={closeDatePicker}
        maximumDate={new Date()}
      />

      <KeyboardAvoidingView className="flex-1" behavior={keyboardBehavior}>
        <ScrollView
          className="flex-1"
          contentContainerClassName="px-4 pt-5 pb-6"
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
        >
          <AmountField
            value={form.values.amount}
            onChangeText={form.setAmount}
            isValid={form.amountIsValid}
          />
          <ExpenseDetailsCard
            title={form.values.title}
            onChangeTitle={form.setTitle}
            titleIsValid={form.titleIsValid}
            dateLabel={dateLabel}
            onPressDate={openDatePicker}
          />
          <QuickDateChips
            quickDates={form.quickDates}
            selectedDate={form.values.date}
            onSelect={form.setDate}
            onPickDate={openDatePicker}
          />
        </ScrollView>

        <ManageExpenseActions
          isEdit={isEdit}
          canSubmit={canSubmit}
          isSaving={isSaving}
          onSubmit={submit}
          onDelete={openDeleteConfirm}
        />
      </KeyboardAvoidingView>
    </View>
  );
};
