import { formatLocalizedDate } from '@shared/utils/date';
import { getFormattedDate } from '@shared/utils/utility';

// The form keeps dates as local "YYYY-MM-DD" strings, like getFormattedDate returns.
const DAY_SECONDS = 24 * 60 * 60;

const nowSeconds = () => Date.now() / 1000;

export const todayString = () => getFormattedDate(nowSeconds());
export const yesterdayString = () => getFormattedDate(nowSeconds() - DAY_SECONDS);

// "YYYY-MM-DD" alone would parse as UTC; build the local date instead.
export const toLocalDate = (value: string) => {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
};

// Unix seconds of the day's local midnight.
export const toDateSeconds = (value: string) => Math.floor(toLocalDate(value).getTime() / 1000);

export const formatDisplayDate = (value: string) => {
  try {
    return formatLocalizedDate(toLocalDate(value), {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return value;
  }
};
