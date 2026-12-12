import React from 'react';
import { ScrollView, View } from 'react-native';

import i18n from '@shared/i18n/config';
import { NavigationHeader } from '@shared/components/NavigationHeader';
import Banknote from '@assets/svgs/banknote-arrow-down.svg';
import Languages from '@assets/svgs/languages.svg';
import SunMoon from '@assets/svgs/sun-moon.svg';
import Info from '@assets/svgs/info.svg';
import BackupSection from '../components/BackupSection';
import OptionPicker from '../components/OptionPicker';
import { SettingsRow } from '../components/SettingsRow';
import { SettingsSection } from '../components/SettingsSection';
import { languageOptions, themeOptions } from '../data/settingsOptions';
import { useSettingsScreen } from '../hooks/useSettingsScreen';

const Settings = () => {
  const {
    budgetLabel,
    hasBudget,
    goToBudget,
    language,
    languageLabel,
    languagePickerRef,
    openLanguagePicker,
    changeLanguage,
    theme,
    themeLabel,
    themePickerRef,
    openThemePicker,
    changeTheme,
    appVersion,
  } = useSettingsScreen();

  return (
    <View className="flex-1 bg-bgScreen">
      <NavigationHeader title={i18n.t('Settings')} />
      <OptionPicker
        ref={languagePickerRef}
        title={i18n.t('chooseLanguage')}
        options={languageOptions}
        selected={language}
        onSelect={changeLanguage}
      />
      <OptionPicker
        ref={themePickerRef}
        title={i18n.t('chooseTheme')}
        options={themeOptions}
        selected={theme}
        onSelect={changeTheme}
      />
      <ScrollView contentContainerClassName="px-[4%] py-4">
        <SettingsSection title={i18n.t('Budget')}>
          <SettingsRow
            Icon={Banknote}
            label={i18n.t('monthlyBudget')}
            value={budgetLabel}
            valueStyle={hasBudget ? 'font-num-medium' : undefined}
            onPress={goToBudget}
            testID="settings-budget"
          />
        </SettingsSection>

        <BackupSection />

        <SettingsSection title={i18n.t('preferences')}>
          <SettingsRow
            Icon={Languages}
            label={i18n.t('language')}
            value={languageLabel}
            onPress={openLanguagePicker}
            testID="settings-language"
          />
          <SettingsRow
            Icon={SunMoon}
            label={i18n.t('theme')}
            value={themeLabel}
            onPress={openThemePicker}
            testID="settings-theme"
          />
        </SettingsSection>

        <SettingsSection title={i18n.t('about')}>
          <SettingsRow
            Icon={Info}
            label={i18n.t('appVersion')}
            value={appVersion}
            valueStyle="font-num-medium"
          />
        </SettingsSection>
      </ScrollView>
    </View>
  );
};

export default Settings;
