import { useEffect } from 'react';
import { AppState, Platform } from 'react-native';
import { reloadAppAsync } from 'expo';
import { getLocales } from 'expo-localization';

import { getLanguagePreference } from '@shared/i18n/language';

const nativeLanguage = () => `${getLanguagePreference()}-${getLocales()[0]?.languageCode}`;

// Android keeps the app alive when the user changes the language in system settings;
// reload on return so the new language and layout direction apply.
export const useReloadOnLanguageChange = () => {
  useEffect(() => {
    if (Platform.OS !== 'android') return;
    const startupLanguage = nativeLanguage();
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active' && nativeLanguage() !== startupLanguage) {
        reloadAppAsync();
      }
    });
    return () => subscription.remove();
  }, []);
};
