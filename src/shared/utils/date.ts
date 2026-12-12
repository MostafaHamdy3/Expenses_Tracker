import { appLanguage } from '@shared/i18n/resources';

// Arabic UI keeps Latin digits so numbers match the rest of the app.
export const dateLocale = appLanguage === 'ar' ? 'ar-u-nu-latn' : 'en-US';

export const formatLocalizedDate = (date: Date, options: Intl.DateTimeFormatOptions) =>
  date.toLocaleDateString(dateLocale, options);

export const formatShortDate = (date: Date) =>
  formatLocalizedDate(date, { day: 'numeric', month: 'short', year: 'numeric' });
