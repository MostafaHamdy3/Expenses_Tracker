import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { ManageExpense } from '@features/expenses';
import { useAppBootstrap } from '../hooks/useAppBootstrap';
import { useNavigationTheme } from '../hooks/useNavigationTheme';
import { useReloadOnLanguageChange } from '../hooks/useReloadOnLanguageChange';
import { MainTabs } from './MainTabs';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const screenOptions = { headerShown: false };

export const AppNavigator = () => {
  const isReady = useAppBootstrap();
  const navigationTheme = useNavigationTheme();
  useReloadOnLanguageChange();

  if (!isReady) {
    return null;
  }

  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator id={undefined} screenOptions={screenOptions}>
        <Stack.Screen name="ExpensesOverview" component={MainTabs} />
        <Stack.Screen name="ManageExpense" component={ManageExpense} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
