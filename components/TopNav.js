import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useI18n } from "../i18n";
import { VAR } from "../constants/theme";
import { useGlobalBottomSheet } from "../components/GlobalBottomSheetProvider";
import SettingsSheetContent from "./SettingsSheetContent";

export default function TopNav() {
  const { t } = useI18n();
  const { open, close } = useGlobalBottomSheet();

  return (
    <SafeAreaView edges={["top"]} style={styles.safeArea}>
      <View style={styles.container}>

        {/* APP NAME */}
        <Text style={styles.title}>{t("common.appName")}</Text>

       
   
        {/* LANGUAGE BUTTON */}
        <Pressable
          onPress={() => open(<SettingsSheetContent close={close} />)}
          style={styles.iconBtn}
        >
          <Ionicons name="language-outline" size={22} color={VAR.primaryDark} />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#ffffff",
  },
  container: {
    height: 48,
    paddingHorizontal: VAR.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#ffffff",
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  iconBtn: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 999,
  },
  title: {
    ...VAR.subtitle,
    color: VAR.primaryDark,
    marginLeft: VAR.sm,
  },
});
