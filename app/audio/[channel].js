import { useRef } from "react";
import { Text, StyleSheet, ScrollView } from "react-native";
import { useLocalSearchParams } from "expo-router";
import AudioPlayer from "../../components/AudioPlayer";
import { useI18n } from "../../i18n";
import { VAR } from "../../constants/theme";
import { s } from "../../constants/styles";

export default function ChannelPage() {
  const { channel } = useLocalSearchParams();
  const channelName = Array.isArray(channel) ? channel[0] : channel;

  const { t } = useI18n();
  const userName = useRef(`user-${Math.floor(Math.random() * 10000)}`).current;

  return (
    <ScrollView 
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={s.title}>{t("audio.title")}</Text>
      <Text style={s.subtitle}>
        {t("audio.subtitle")}: {channelName}
      </Text>

      <AudioPlayer
        channelName={channelName}
        userName={userName}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: VAR.lg,
    paddingTop: VAR.xl,
    paddingBottom: VAR.xl * 2, // add room for logs + buttons
  },
});
