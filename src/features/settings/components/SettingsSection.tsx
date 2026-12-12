import React, { Children, Fragment } from 'react';
import { Text, View } from 'react-native';

import { fonts } from '@shared/theme/fonts';

type SettingsSectionProps = {
  title: string;
  /** Shown under the card. */
  hint?: string;
  children: React.ReactNode;
};

// A titled card of settings rows, with a divider between rows.
export const SettingsSection = ({ title, hint, children }: SettingsSectionProps) => {
  const rows = Children.toArray(children);

  return (
    <>
      <Text className={`text-[14px] text-placeholderColor ${fonts.medium} mt-3 mb-1.5 mx-1`}>
        {title}
      </Text>
      <View className="bg-bgContainer border border-borderColor rounded-xl overflow-hidden">
        {rows.map((row, index) => (
          <Fragment key={index}>
            {index > 0 && <View className="h-px bg-borderColor mx-4" />}
            {row}
          </Fragment>
        ))}
      </View>
      {!!hint && (
        <Text
          className={`text-[13px] text-placeholderColor ${fonts.regular} mt-1.5 mx-1 leading-5`}
        >
          {hint}
        </Text>
      )}
    </>
  );
};
