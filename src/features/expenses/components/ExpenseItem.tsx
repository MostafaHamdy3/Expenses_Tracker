import React from "react";
import { Text, View, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { formatCompactMoney, getFormattedDate } from "../../../shared/utils/utility";
import type { RootStackParamList } from "../../../app/navigation/AppNavigation";
import { fonts } from "../../../shared/theme/fonts";
import type { Expense } from "../types/expense";

const textBase = `self-start text-mainColor ${fonts.medium}`;

export const ExpenseItem = ({ id, title, amount, date }: Expense) => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const expensePressHandler = () => {
    navigation.navigate("ManageExpense", { data: { id, title, amount, date } });
  };

  return (
    <TouchableOpacity
      onPress={expensePressHandler}
      activeOpacity={0.9}
      className="px-4 py-3 my-1 mx-4 bg-bgContainer rounded-md flex-row justify-between items-center shadow-xs"
    >
      <View>
        <Text className={`${textBase} text-[16px] ${fonts.bold} mb-1`}>
          {title}
        </Text>
        <Text className={textBase}>{getFormattedDate(date.seconds)}</Text>
      </View>
      <View className="px-3 py-2 bg-bgContainer justify-center items-center border border-borderColor rounded-xl">
        <Text className="text-primaryColor font-num-bold">
          {formatCompactMoney(+amount)}
        </Text>
      </View>
    </TouchableOpacity>
  );
};
