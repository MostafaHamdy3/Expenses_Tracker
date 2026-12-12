import React, { useRef, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

import i18n from "../../../shared/i18n/config";
import { fonts } from "../../../shared/theme/fonts";
import type { RootStackParamList } from "../../../app/navigation/AppNavigation";
import { useBudget } from "../../budget";
import { NavigationHeader } from "../../../shared/components/NavigationHeader";
import { SettingsRow } from "../components/SettingsRow";
import BackupSection from "../components/BackupSection";
import OptionPicker, {
  type OptionPickerHandle,
  type PickerOption,
} from "../components/OptionPicker";
import {
  type LanguagePreference,
  applyLanguagePreference,
  getLanguagePreference,
  languageNames,
} from "../../../shared/i18n/language";
import {
  type ThemePreference,
  applyThemePreference,
  getThemePreference,
} from "../../../shared/theme/themePreference";
import { formatMoney } from "../../../shared/utils/utility";
import appConfig from "../../../../app.json";
import Banknote from "../../../assets/svgs/banknote-arrow-down.svg";
import Languages from "../../../assets/svgs/languages.svg";
import SunMoon from "../../../assets/svgs/sun-moon.svg";
import Info from "../../../assets/svgs/info.svg";

const sectionTitle = `text-[14px] text-placeholderColor ${fonts.medium} mt-3 mb-1.5 mx-1`;
const section =
  "bg-bgContainer border border-borderColor rounded-xl overflow-hidden";

const languageOptions: PickerOption<LanguagePreference>[] = [
  { value: "system", label: () => i18n.t("deviceLanguage") },
  { value: "ar", label: () => languageNames.ar },
  { value: "en", label: () => languageNames.en },
];

const themeOptions: PickerOption<ThemePreference>[] = [
  { value: "system", label: () => i18n.t("systemTheme") },
  { value: "light", label: () => i18n.t("lightTheme") },
  { value: "dark", label: () => i18n.t("darkTheme") },
];

const Settings = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { data: userBudget = 0 } = useBudget();

  const [language, setLanguage] = useState<LanguagePreference>(
    getLanguagePreference,
  );

  const [theme, setTheme] = useState<ThemePreference>(getThemePreference);

  const languagePickerRef = useRef<OptionPickerHandle>(null);
  const themePickerRef = useRef<OptionPickerHandle>(null);

  const changeLanguageHandler = async (selected: LanguagePreference) => {
    if (selected === language) return;
    setLanguage(selected);
    await applyLanguagePreference(selected);
  };

  const changeThemeHandler = async (selected: ThemePreference) => {
    if (selected === theme) return;
    setTheme(selected);
    await applyThemePreference(selected);
  };

  const budgetHandler = () => {
    navigation.navigate("ExpensesOverview", { screen: "Budget" });
  };

  return (
    <View className="flex-1 bg-bgScreen">
      <NavigationHeader title={i18n.t("Settings")} />
      <OptionPicker
        ref={languagePickerRef}
        title={i18n.t("chooseLanguage")}
        options={languageOptions}
        selected={language}
        onSelect={changeLanguageHandler}
      />
      <OptionPicker
        ref={themePickerRef}
        title={i18n.t("chooseTheme")}
        options={themeOptions}
        selected={theme}
        onSelect={changeThemeHandler}
      />
      <ScrollView contentContainerClassName="px-[4%] py-4">
        <Text className={sectionTitle}>{i18n.t("Budget")}</Text>
        <View className={section}>
          <SettingsRow
            Icon={Banknote}
            label={i18n.t("monthlyBudget")}
            value={userBudget ? formatMoney(userBudget) : i18n.t("notSet")}
            valueStyle={userBudget ? "font-num-medium" : undefined}
            onPress={budgetHandler}
          />
        </View>

        <BackupSection sectionTitleStyle={sectionTitle} sectionStyle={section} />

        <Text className={sectionTitle}>{i18n.t("preferences")}</Text>
        <View className={section}>
          <SettingsRow
            Icon={Languages}
            label={i18n.t("language")}
            value={
              language === "system"
                ? i18n.t("deviceLanguage")
                : languageNames[language]
            }
            onPress={() => languagePickerRef.current?.present()}
          />
          <View className="h-px bg-borderColor mx-4" />
          <SettingsRow
            Icon={SunMoon}
            label={i18n.t("theme")}
            value={themeOptions.find(({ value }) => value === theme)?.label()}
            onPress={() => themePickerRef.current?.present()}
          />
        </View>

        <Text className={sectionTitle}>{i18n.t("about")}</Text>
        <View className={section}>
          <SettingsRow
            Icon={Info}
            label={i18n.t("appVersion")}
            value={appConfig.expo.version}
            valueStyle="font-num-medium"
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default Settings;
