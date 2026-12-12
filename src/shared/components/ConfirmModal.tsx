import React from 'react';
import { Image, Modal, Pressable, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import i18n from '@shared/i18n/config';
import { fonts } from '@shared/theme/fonts';
import { Button } from './Button';

type ConfirmModalProps = {
  showModal: boolean;
  closeModal: () => void;
  confirm: () => void;
  isLoading: boolean;
  title: string;
};

export const ConfirmModal = ({
  showModal,
  closeModal,
  confirm,
  isLoading,
  title,
}: ConfirmModalProps) => {
  return (
    <Modal
      visible={showModal}
      transparent
      animationType="fade"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={closeModal}
    >
      <View className="flex-1 bg-overlay items-center justify-center">
        <Pressable
          className="absolute inset-0"
          onPress={closeModal}
          accessibilityRole="button"
          accessibilityLabel={i18n.t('cancel')}
          testID="confirm-modal-backdrop"
        />
        <Animated.View
          entering={FadeInDown.duration(300)}
          className="w-[92%] justify-center items-center"
        >
          <View className="w-full justify-center items-center rounded-[20px] bg-bgContainer overflow-hidden">
            <View className="flex-col justify-center items-center p-5">
              <Image
                source={require('@assets/icons/exclamation.png')}
                resizeMode="contain"
                className="w-16 h-16 my-4"
              />
              {title && (
                <View className="items-center justify-center w-full">
                  <Text
                    className={`text-center text-[18px] ${fonts.medium} text-mainColor mx-6 leading-6.5`}
                  >
                    {title}
                  </Text>
                </View>
              )}
              <View className="w-full flex-col justify-center items-center mt-3.75">
                <Button
                  btnText={i18n.t('cancel')}
                  customStyle="w-75 bg-lightBg mb-0"
                  onPress={closeModal}
                />
                <Button
                  btnText={i18n.t('confirm')}
                  customStyle="w-75 bg-bgContainer"
                  textStyle="text-mainColor"
                  onPress={confirm}
                  isLoading={isLoading}
                  loadingColorClassName="accent-darkBg"
                />
              </View>
            </View>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};
