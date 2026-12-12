import { DarkTheme, DefaultTheme, type Theme } from '@react-navigation/native';
import { useUniwind } from 'uniwind';

import { useTheme } from '@shared/theme/useTheme';

// React Navigation theme built from the app's color tokens.
export const useNavigationTheme = (): Theme => {
  const { getThemeColor } = useTheme();
  const { theme } = useUniwind();

  const baseTheme = theme === 'dark' ? DarkTheme : DefaultTheme;
  return {
    ...baseTheme,
    colors: {
      ...baseTheme.colors,
      primary: getThemeColor('primaryColor'),
      background: getThemeColor('bgScreen'),
      card: getThemeColor('bgScreen'),
      text: getThemeColor('mainColor'),
      border: getThemeColor('borderColor'),
    },
  };
};
