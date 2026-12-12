import { useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated';

// Tracks a list's vertical scroll offset on the UI thread for scroll-driven animations.
export const useScrollOffset = () => {
  const scrollY = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  return { scrollY, scrollHandler };
};
