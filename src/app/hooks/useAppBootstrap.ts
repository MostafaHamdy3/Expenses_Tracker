import { useEffect, useState } from 'react';
import * as SplashScreen from 'expo-splash-screen';

import { getDatabase } from '@shared/db/database';
import { loadThemePreference } from '@shared/theme/themePreference';

void SplashScreen.preventAutoHideAsync();

// Loads what the first screen needs (theme, database), then hides the splash screen.
export const useAppBootstrap = () => {
  const [isReady, setIsReady] = useState<boolean>(false);

  useEffect(() => {
    let cancelled = false;
    const prepare = async () => {
      await Promise.allSettled([loadThemePreference(), getDatabase()]);
      if (!cancelled) setIsReady(true);
    };

    prepare();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (isReady) {
      void SplashScreen.hideAsync();
    }
  }, [isReady]);

  return isReady;
};
