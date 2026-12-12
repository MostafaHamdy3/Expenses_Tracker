import i18n from '@shared/i18n/config';
import { type LanguagePreference, languageNames } from '@shared/i18n/language';
import type { ThemePreference } from '@shared/theme/themePreference';
import type { PickerOption } from '../components/OptionPicker';

// Labels are functions so they are translated when shown, not when this module loads.
export const languageOptions: PickerOption<LanguagePreference>[] = [
  { value: 'system', label: () => i18n.t('deviceLanguage') },
  { value: 'ar', label: () => languageNames.ar },
  { value: 'en', label: () => languageNames.en },
];

export const themeOptions: PickerOption<ThemePreference>[] = [
  { value: 'system', label: () => i18n.t('systemTheme') },
  { value: 'light', label: () => i18n.t('lightTheme') },
  { value: 'dark', label: () => i18n.t('darkTheme') },
];

export const getOptionLabel = <T extends string>(options: PickerOption<T>[], value: T) =>
  options.find((option) => option.value === value)?.label() ?? '';
