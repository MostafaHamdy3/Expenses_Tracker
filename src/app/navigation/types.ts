import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import type { Expense } from '@features/expenses';

export type RootStackParamList = {
  ExpensesOverview: { screen: keyof ExpensesOverviewParamList } | undefined;
  ManageExpense: { data: Expense };
};

export type ExpensesOverviewParamList = {
  Expenses: undefined;
  AddExpenses: undefined;
  Budget: undefined;
  Settings: undefined;
};

export type RootNavigation = NativeStackNavigationProp<RootStackParamList>;
