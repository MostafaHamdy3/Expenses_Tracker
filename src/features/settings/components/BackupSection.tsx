import React from 'react';

import i18n from '@shared/i18n/config';
import { ConfirmModal } from '@shared/components/ConfirmModal';
import Upload from '@assets/svgs/upload.svg';
import Download from '@assets/svgs/download.svg';
import { useBackupSection } from '../hooks/useBackupSection';
import { SettingsRow } from './SettingsRow';
import { SettingsSection } from './SettingsSection';

const BackupSection = () => {
  const {
    lastBackupLabel,
    isBackupStale,
    isExporting,
    isRestoreBusy,
    exportBackup,
    startRestore,
    isRestoreConfirmVisible,
    restoreConfirmTitle,
    isRestoring,
    cancelRestore,
    confirmRestore,
  } = useBackupSection();

  return (
    <>
      <ConfirmModal
        showModal={isRestoreConfirmVisible}
        closeModal={cancelRestore}
        confirm={confirmRestore}
        isLoading={isRestoring}
        title={restoreConfirmTitle}
      />
      <SettingsSection title={i18n.t('backup')} hint={i18n.t('backupHint')}>
        <SettingsRow
          Icon={Upload}
          label={i18n.t('exportBackup')}
          value={lastBackupLabel}
          valueStyle={isBackupStale ? 'text-warning' : undefined}
          isLoading={isExporting}
          onPress={exportBackup}
          testID="settings-export-backup"
        />
        <SettingsRow
          Icon={Download}
          label={i18n.t('restoreBackup')}
          isLoading={isRestoreBusy}
          onPress={startRestore}
          testID="settings-restore-backup"
        />
      </SettingsSection>
    </>
  );
};

export default BackupSection;
