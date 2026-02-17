// app/(tabs)/info.js
import { View, Text, ScrollView } from "react-native";
import { s } from "../../constants/styles";
import { useI18n } from "../../i18n";

export default function InfoScreen() {
  const { t } = useI18n();
  return (
    <ScrollView contentContainerStyle={s.container}>
      <Text style={s.title}>{t("info.title")}</Text>

      <Text style={s.paragraph}>
        {t("info.step1")}
      </Text>
      <Text style={s.paragraph}>
        {t("info.step2")}
      </Text>
      <Text style={s.paragraph}>
        {t("info.step3")}
      </Text>

      <Text style={[s.subtitle, { marginTop: 24 }]}>{t("info.tips")}</Text>
      <Text style={s.paragraph}>
        • {t("info.tip1")}
      </Text>
      <Text style={s.paragraph}>
        • {t("info.tip2")}
      </Text>
      <Text style={s.paragraph}>
        • {t("info.tip3")}
      </Text>
    </ScrollView>
  );
}