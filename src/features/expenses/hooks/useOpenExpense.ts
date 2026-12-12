import { useNavigation } from '@react-navigation/native';

import type { RootNavigation } from '@app/navigation/types';
import type { Expense } from '../types/expense';

// Opens the edit screen for an expense.
export const useOpenExpense = () => {
  const navigation = useNavigation<RootNavigation>();
  return (expense: Expense) => navigation.navigate('ManageExpense', { data: expense });
};
