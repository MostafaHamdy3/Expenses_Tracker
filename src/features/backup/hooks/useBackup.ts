import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { exportBackup, fetchLastBackupAt, pickBackup, restoreBackup } from '../api/backup';

export const backupKeys = {
  lastBackupAt: ['backup', 'lastBackupAt'] as const,
};

export const useLastBackupAt = () =>
  useQuery({
    queryKey: backupKeys.lastBackupAt,
    queryFn: fetchLastBackupAt,
    // Only changes through useExportBackup, which updates the cache itself.
    staleTime: Infinity,
  });

export const useExportBackup = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: exportBackup,
    // null = the user closed the folder picker; nothing was saved, so nothing changes.
    onSuccess: (exportedAt) => {
      if (exportedAt) queryClient.setQueryData(backupKeys.lastBackupAt, exportedAt);
    },
  });
};

export const usePickBackup = () => useMutation({ mutationFn: pickBackup });

export const useRestoreBackup = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: restoreBackup,
    // A restore replaces every table, so every cached query is out of date.
    onSuccess: () => queryClient.invalidateQueries(),
  });
};
