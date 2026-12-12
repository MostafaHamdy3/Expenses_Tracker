import React from "react";
import { Text, View } from "react-native";

import i18n from "../../../shared/i18n/config";
import { appLanguage } from "../../../shared/i18n/resources";
import { fonts } from "../../../shared/theme/fonts";
import { ConfirmModal } from "../../../shared/components/ConfirmModal";
import { useBackupFlow } from "../../backup";
import { SettingsRow } from "./SettingsRow";
import Upload from "../../../assets/svgs/upload.svg";
import Download from "../../../assets/svgs/download.svg";

type BackupSectionProps = {
  sectionTitleStyle: string;
  sectionStyle: string;
};

const dateLocale = appLanguage === "ar" ? "ar-u-nu-latn" : "en-US";
const formatDate = (date: Date) =>
  date.toLocaleDateString(dateLocale, { day: "numeric", month: "short", year: "numeric" });

const BackupSection = ({ sectionTitleStyle, sectionStyle }: BackupSectionProps) => {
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

  return (
    <>
      <ConfirmModal
        showModal={!!pendingSummary}
        closeModal={cancelRestore}
        confirm={confirmRestore}
        isLoading={isRestoring}
        title={
          pendingSummary
            ? i18n.t("confirmRestore", {
                count: pendingSummary.expensesCount,
                date: formatDate(pendingSummary.exportedAt),
              })
            : ""
        }
      />

      <Text className={sectionTitleStyle}>{i18n.t("backup")}</Text>
      <View className={sectionStyle}>
        <SettingsRow
          Icon={Upload}
          label={i18n.t("exportBackup")}
          value={lastBackupAt ? formatDate(lastBackupAt) : i18n.t("neverBackedUp")}
          valueStyle={isBackupStale ? "text-warning" : undefined}
          isLoading={isExporting}
          onPress={exportBackup}
          testID="settings-export-backup"
        />
        <View className="h-px bg-borderColor mx-4" />
        <SettingsRow
          Icon={Download}
          label={i18n.t("restoreBackup")}
          isLoading={isPicking || isRestoring}
          onPress={startRestore}
          testID="settings-restore-backup"
        />
      </View>
      <Text className={`text-[13px] text-placeholderColor ${fonts.regular} mt-1.5 mx-1 leading-5`}>
        {i18n.t("backupHint")}
      </Text>
    </>
  );
};

export default BackupSection;
