import { type Ref, useCallback, useImperativeHandle, useRef } from 'react';
import type { BottomSheetModal } from '@gorhom/bottom-sheet';

export type SheetModalHandle = {
  present: () => void;
  dismiss: () => void;
};

// Owns a bottom sheet's ref and exposes present/dismiss to the parent through `ref`.
// `onPresent` runs right before the sheet opens (e.g. to reset a form); keep it stable.
export const useSheetModal = (ref: Ref<SheetModalHandle>, onPresent?: () => void) => {
  const sheetRef = useRef<BottomSheetModal>(null);

  const present = useCallback(() => {
    onPresent?.();
    sheetRef.current?.present();
  }, [onPresent]);

  const dismiss = useCallback(() => {
    sheetRef.current?.dismiss();
  }, []);

  useImperativeHandle(ref, () => ({ present, dismiss }), [present, dismiss]);

  return { sheetRef, present, dismiss };
};
