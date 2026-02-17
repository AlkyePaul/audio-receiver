import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { useI18n } from "../i18n";
import { VAR } from "../constants/theme";

const SUPPORTED_LOCALES = [
  { code: "it", label: "Italiano" },
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
];

export default function SettingsSheetContent({ close }) {
  const { t, locale, setLocale } = useI18n();

  return (
    <View style={styles.container}>


      <Text style={styles.title}>{t("settings.title")}</Text>
      <Text style={styles.subtitle}>{t("settings.language")}</Text>

      <View style={styles.langRow}>
        {SUPPORTED_LOCALES.map((lng) => {
          const active = locale === lng.code;
          return (
            <Pressable
              key={lng.code}
              onPress={async () => {
                await setLocale(lng.code);
                close();     // Chiude il bottom sheet
              }}
              style={[styles.langChip, active && styles.langChipActive]}
            >
              <Text style={[styles.langChipText, active && styles.langChipTextActive]}>
                {lng.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Pressable onPress={close} style={styles.closeButton}>
        <Text style={styles.closeButtonText}>Close</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
   flex: 1,
   flexGrow: 1,
   height: "100%",
   justifyContent: "center",
   alignItems: "center",
  },
  title: {
    ...VAR.title,
    marginBottom: VAR.sm,
  },
  subtitle: {
    ...VAR.body,
    color: "#6b7280",
    marginBottom: VAR.md,
  },
  langRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: VAR.md,
  },
  langChip: {
    paddingHorizontal: VAR.md,
    paddingVertical: VAR.sm,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: VAR.primary,
    marginRight: VAR.sm,
    marginBottom: VAR.sm,
  },
  langChipActive: {
    backgroundColor: VAR.primary,
  },
  langChipText: {
    color: VAR.primary,
  },
  langChipTextActive: {
    color: "white",
  },
  closeButton: {
    alignSelf: "flex-end",
    paddingHorizontal: VAR.lg,
    paddingVertical: VAR.sm,
    borderRadius: 999,
    backgroundColor: VAR.primaryDark,
    marginTop: VAR.md,
  },
  closeButtonText: {
    color: "white",
    fontWeight: "600",
  },
});
