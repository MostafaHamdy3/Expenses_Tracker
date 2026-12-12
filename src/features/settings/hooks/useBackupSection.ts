import i18n from '@shared/i18n/config';
import { formatShortDate } from '@shared/utils/date';
import { useBackupFlow } from '@features/backup';

// The backup flow mapped to what the Settings backup rows show.
export const useBackupSection = () => {
  const {
    lastBackupAt,
    isBackupStale,
    isExporting,
    isPicking,
    isRestoring,
    pendingSummary,
    exportBackup,
    startRestore,
    cancelRestore,
    confirmRestore,
  } = useBackupFlow();

  return {
    lastBackupLabel: lastBackupAt ? formatShortDate(lastBackupAt) : i18n.t('neverBackedUp'),
    isBackupStale,
    isExporting,
    isRestoreBusy: isPicking || isRestoring,
    exportBackup,
    startRestore,
    isRestoreConfirmVisible: !!pendingSummary,
    restoreConfirmTitle: pendingSummary
      ? i18n.t('confirmRestore', {
          count: pendingSummary.expensesCount,
          date: formatShortDate(pendingSummary.exportedAt),
        })
      : '',
    isRestoring,
    cancelRestore,
    confirmRestore,
  };
};
