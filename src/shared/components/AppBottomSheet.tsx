import React, { forwardRef } from 'react';
import {
  BottomSheetBackdrop,
  type BottomSheetBackdropProps,
  BottomSheetModal,
  type BottomSheetModalProps,
} from '@gorhom/bottom-sheet';

import { useTheme } from '@shared/theme/useTheme';

type AppBottomSheetProps = Omit<
  BottomSheetModalProps,
  'backdropComponent' | 'backgroundStyle' | 'handleIndicatorStyle'
>;

const renderBackdrop = (props: BottomSheetBackdropProps) => (
  <BottomSheetBackdrop {...props} disappearsOnIndex={-1} appearsOnIndex={0} />
);

// A bottom sheet modal with the app's backdrop and theme colors.
export const AppBottomSheet = forwardRef<BottomSheetModal, AppBottomSheetProps>(
  function AppBottomSheet({ enablePanDownToClose = true, ...props }, ref) {
    const { getThemeColor } = useTheme();

    return (
      <BottomSheetModal
        ref={ref}
        backdropComponent={renderBackdrop}
        enablePanDownToClose={enablePanDownToClose}
        backgroundStyle={{ backgroundColor: getThemeColor('bgContainer') }}
        handleIndicatorStyle={{ backgroundColor: getThemeColor('placeholderColor') }}
        {...props}
      />
    );
  },
);
