import { useRef, useState } from 'react';
import { useNavigation } from '@react-navigation/native';

import i18n from '@shared/i18n/config';
import type { SheetModalHandle } from '@shared/hooks/useSheetModal';
import {
  type LanguagePreference,
  applyLanguagePreference,
  getLanguagePreference,
} from '@shared/i18n/language';
import {
  type ThemePreference,
  applyThemePreference,
  getThemePreference,
} from '@shared/theme/themePreference';
import { formatMoney } from '@shared/utils/utility';
import { APP_VERSION } from '@shared/config/appInfo';
import type { RootNavigation } from '@app/navigation/types';
import { useBudget } from '@features/budget';
import { getOptionLabel, languageOptions, themeOptions } from '../data/settingsOptions';

// Screen state for settings: language and theme choices, the budget row and the app version.
export const useSettingsScreen = () => {
  const navigation = useNavigation<RootNavigation>();
  const { data: budget = 0 } = useBudget();

  const [language, setLanguage] = useState<LanguagePreference>(getLanguagePreference);
  const [theme, setTheme] = useState<ThemePreference>(getThemePreference);

  const languagePickerRef = useRef<SheetModalHandle>(null);
  const themePickerRef = useRef<SheetModalHandle>(null);

  const changeLanguage = async (selected: LanguagePreference) => {
    if (selected === language) return;
    setLanguage(selected);
    await applyLanguagePreference(selected);
  };

  const changeTheme = async (selected: ThemePreference) => {
    if (selected === theme) return;
    setTheme(selected);
    await applyThemePreference(selected);
  };

  return {
    budgetLabel: budget ? formatMoney(budget) : i18n.t('notSet'),
    hasBudget: budget > 0,
    goToBudget: () => navigation.navigate('ExpensesOverview', { screen: 'Budget' }),
    language,
    languageLabel: getOptionLabel(languageOptions, language),
    languagePickerRef,
    openLanguagePicker: () => languagePickerRef.current?.present(),
    changeLanguage,
    theme,
    themeLabel: getOptionLabel(themeOptions, theme),
    themePickerRef,
    openThemePicker: () => themePickerRef.current?.present(),
    changeTheme,
    appVersion: APP_VERSION,
  };
};
