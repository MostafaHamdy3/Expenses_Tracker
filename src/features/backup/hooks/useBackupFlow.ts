import { Alert } from 'react-native';

import i18n from '@shared/i18n/config';
import { BackupError } from '../types/backup';
import { isBackupStale } from '../utils/backupReminder';
import { useExportBackup, useLastBackupAt, usePickBackup, useRestoreBackup } from './useBackup';

const showError = (error: unknown) => {
  const messageKey = error instanceof BackupError ? error.code : 'backupUnexpectedError';
  Alert.alert(i18n.t('backupFailedTitle'), i18n.t(messageKey));
};

// Screen state for exporting and restoring: export -> pick a folder -> file written there;
// restore -> pick + validate -> user confirms -> replace data.
export const useBackupFlow = () => {
  const { data: lastBackupAt = null } = useLastBackupAt();
  const exportMutation = useExportBackup();
  const pickMutation = usePickBackup();
  const restoreMutation = useRestoreBackup();

  // The validated backup waiting for confirmation lives only in the pick mutation's state.
  const pendingBackup = pickMutation.data ?? null;

  const exportBackup = () => {
    exportMutation.mutate(undefined, { onError: showError });
  };

  const startRestore = () => {
    pickMutation.mutate(undefined, { onError: showError });
  };

  const cancelRestore = () => {
    pickMutation.reset();
  };

  const confirmRestore = () => {
    if (!pendingBackup) return;
    const { expensesCount } = pendingBackup.summary;
    restoreMutation.mutate(pendingBackup.data, {
      onSuccess: () => {
        Alert.alert(
          i18n.t('restoreDoneTitle'),
          i18n.t('restoreDoneMessage', { count: expensesCount }),
        );
      },
      onError: showError,
      // Drop the in-memory copy of the file whether the restore worked or not.
      onSettled: () => pickMutation.reset(),
    });
  };

  return {
    lastBackupAt,
    isBackupStale: isBackupStale(lastBackupAt),
    isExporting: exportMutation.isPending,
    isPicking: pickMutation.isPending,
    isRestoring: restoreMutation.isPending,
    pendingSummary: pendingBackup?.summary ?? null,
    exportBackup,
    startRestore,
    cancelRestore,
    confirmRestore,
  };
};
