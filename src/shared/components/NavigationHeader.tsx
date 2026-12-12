import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { isRTL } from '@shared/i18n/resources';
import i18n from '@shared/i18n/config';
import { fonts } from '@shared/theme/fonts';
import { useTheme } from '@shared/theme/useTheme';
import ArrowBack from '@assets/svgs/arrow-right.svg';

type NavigationHeaderProps = {
  title: string;
  showArrow?: boolean;
};

const arrowStyle = { transform: [{ rotate: isRTL() ? '0deg' : '180deg' }] };

export const NavigationHeader = ({ title, showArrow }: NavigationHeaderProps) => {
  const navigation = useNavigation();
  const { getThemeColor } = useTheme();

  const goBackHandler = () => {
    navigation.goBack();
  };

  return (
    <View className="h-25 flex-row justify-between items-center bg-primaryColor px-2 rounded-b-lg pt-10.5">
      <View className="flex-row-reverse items-center gap-1">
        <Text className={`text-white text-[18px] ${fonts.medium} ${showArrow ? 'mx-0.5' : 'mx-2'}`}>
          {title}
        </Text>
        {showArrow && (
          <Pressable
            onPress={goBackHandler}
            accessibilityRole="button"
            accessibilityLabel={i18n.t('goBack')}
            testID="navigation-header-back"
          >
            <ArrowBack color={getThemeColor('white')} style={arrowStyle} />
          </Pressable>
        )}
      </View>
    </View>
  );
};
