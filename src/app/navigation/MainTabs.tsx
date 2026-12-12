import React from 'react';
import { Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { SvgProps } from 'react-native-svg';

import { Expenses, ManageExpense } from '@features/expenses';
import { Budget } from '@features/budget';
import { Settings } from '@features/settings';
import i18n from '@shared/i18n/config';
import { fonts } from '@shared/theme/fonts';
import { useTheme } from '@shared/theme/useTheme';
import BadgePlus from '@assets/svgs/badge-plus.svg';
import Banknote from '@assets/svgs/banknote-arrow-down.svg';
import Coins from '@assets/svgs/hand-coins.svg';
import SettingsIcon from '@assets/svgs/settings.svg';
import type { ExpensesOverviewParamList } from './types';

const Tab = createBottomTabNavigator<ExpensesOverviewParamList>();

const tabIcons: Record<keyof ExpensesOverviewParamList, React.FC<SvgProps>> = {
  Expenses: Coins,
  AddExpenses: BadgePlus,
  Budget: Banknote,
  Settings: SettingsIcon,
};

export const MainTabs = () => {
  const { getThemeColor } = useTheme();
  const activeColor = getThemeColor('primaryColor');
  const inactiveColor = getThemeColor('mainColor');

  return (
    <Tab.Navigator
      id={undefined}
      screenOptions={({ route }) => {
        const TabIcon = tabIcons[route.name];
        return {
          tabBarActiveTintColor: activeColor,
          tabBarInactiveTintColor: inactiveColor,
          tabBarIcon: ({ focused }) => (
            <TabIcon width={24} height={24} color={focused ? activeColor : inactiveColor} />
          ),
          tabBarLabel: ({ children, color }) => (
            <Text className={`text-[12px] mb-0.5 ${fonts.medium}`} style={{ color }}>
              {i18n.t(`${children}`)}
            </Text>
          ),
          tabBarStyle: {
            height: 60,
            backgroundColor: getThemeColor('bgScreen'),
            paddingTop: 2,
          },
          headerShown: false,
        };
      }}
    >
      <Tab.Screen name="Expenses" component={Expenses} />
      <Tab.Screen name="AddExpenses" component={ManageExpense} />
      <Tab.Screen name="Budget" component={Budget} />
      <Tab.Screen name="Settings" component={Settings} />
    </Tab.Navigator>
  );
};
