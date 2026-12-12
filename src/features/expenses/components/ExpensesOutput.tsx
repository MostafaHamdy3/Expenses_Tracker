import React, { useCallback } from 'react';
import {
  Text,
  FlatList,
  View,
  type ListRenderItem,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';

import Animated from 'react-native-reanimated';

import { fonts } from '@shared/theme/fonts';
import type { Expense } from '../types/expense';
import { useScrollOffset } from '../hooks/useScrollOffset';
import { AnimatedExpenseItem } from './AnimatedExpenseItem';

type ExpensesOutputProps = {
  expenses: Expense[];
  fallBackText: string;
  refreshing: boolean;
  onRefresh: () => void;
  onEndReached: () => void;
  isLoadingMore: boolean;
};

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList<Expense>);
const ITEM_HEIGHT = 70;

const keyExtractor = (item: Expense) => String(item.id);

export const ExpensesOutput = ({
  expenses,
  fallBackText,
  refreshing,
  onRefresh,
  onEndReached,
  isLoadingMore,
}: ExpensesOutputProps) => {
  const { scrollY, scrollHandler } = useScrollOffset();

  const renderItem: ListRenderItem<Expense> = useCallback(
    ({ item, index }) => {
      const itemPosition = index * ITEM_HEIGHT + 60;

      return <AnimatedExpenseItem item={item} itemPosition={itemPosition} scrollY={scrollY} />;
    },
    [scrollY],
  );

  return (
    <AnimatedFlatList
      data={expenses}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
      onScroll={scrollHandler}
      scrollEventThrottle={16}
      onEndReached={onEndReached}
      onEndReachedThreshold={0.5}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colorsClassName="accent-primaryColor"
          tintColorClassName="accent-primaryColor"
        />
      }
      ListEmptyComponent={
        <Text
          className={`text-mainColor text-[20px] ${fonts.medium} mx-10.5 text-center mt-[50%] leading-7.5`}
        >
          {fallBackText}
        </Text>
      }
      ListFooterComponent={
        isLoadingMore ? (
          <ActivityIndicator className="my-4" colorClassName="accent-primaryColor" />
        ) : (
          <View className="h-3" />
        )
      }
    />
  );
};
