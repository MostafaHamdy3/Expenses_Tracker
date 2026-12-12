import React from 'react';
import { Image, Text, View } from 'react-native';

import i18n from '@shared/i18n/config';
import { fonts } from '@shared/theme/fonts';
import { Button } from '@shared/components/Button';
import { card } from './styles';

type BudgetEmptyStateProps = {
  onSetBudget: () => void;
};

export const BudgetEmptyState = ({ onSetBudget }: BudgetEmptyStateProps) => (
  <View className={`${card} items-center px-6 py-8`}>
    <Image source={require('@assets/icons/specify_budget.jpg')} className="w-36 h-36 rounded-3xl" />
    <Text className={`text-[20px] text-mainColor text-center ${fonts.bold} mt-6`}>
      {i18n.t('noBudgetTitle')}
    </Text>
    <Text
      className={`text-[15px] text-placeholderColor text-center ${fonts.regular} mt-2 leading-5.5`}
    >
      {i18n.t('noBudgetDescription')}
    </Text>
    <Button
      btnText={i18n.t('setBudget')}
      onPress={onSetBudget}
      customStyle="w-full h-13 m-0 mt-6 rounded-2xl"
      textStyle={`text-[16px] ${fonts.bold}`}
      testID="budget-set"
    />
  </View>
);
