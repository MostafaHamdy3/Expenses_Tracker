import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import type { SvgProps } from 'react-native-svg';

import { fonts } from '@shared/theme/fonts';
import { useTheme } from '@shared/theme/useTheme';
import Edit from '@assets/svgs/square-pen.svg';
import { card } from './styles';

type StatTileProps = {
  Icon: React.FC<SvgProps>;
  label: string;
  value: string;
  onPress?: () => void;
  testID?: string;
};

// One labelled number on the budget screen; editable when `onPress` is given.
export const StatTile = ({ Icon, label, value, onPress, testID }: StatTileProps) => {
  const { getThemeColor } = useTheme();

  return (
    <TouchableOpacity
      className={`${card} flex-row items-center px-4 py-3.5`}
      activeOpacity={0.7}
      disabled={!onPress}
      onPress={onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={`${label}, ${value}`}
      testID={testID}
    >
      <View className="w-9 h-9 rounded-full items-center justify-center bg-bgScreen me-3">
        <Icon width={18} height={18} color={getThemeColor('placeholderColor')} />
      </View>
      <Text className={`flex-1 text-[15px] text-placeholderColor text-start ${fonts.medium}`}>
        {label}
      </Text>
      <Text className="text-[17px] text-mainColor font-num-bold" numberOfLines={1}>
        {value}
      </Text>
      {onPress && (
        <View className="ms-3">
          <Edit width={16} height={16} color={getThemeColor('primaryColor')} />
        </View>
      )}
    </TouchableOpacity>
  );
};
