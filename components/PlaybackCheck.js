import { useEffect, useState } from "react";
import { View, Text } from "react-native";
import Audio from "expo-audio";

export default function PlaybackCheck() {
  const [warning, setWarning] = useState(null);

  useEffect(() => {
    Audio.setAudioModeAsync({
      playsInSilentModeIOS: true,
      allowsRecordingIOS: false,
      staysActiveInBackground: false,
    });

    const interval = setInterval(async () => {
      try {
        const volume = await Audio.getVolumeAsync();

        if (volume === 0) {
          setWarning("Volume is at 0%. Increase volume to hear the guide.");
        } else {
          setWarning(null);
        }
      } catch (e) {
        console.log("Volume check error", e);
      }
    }, 800);

    return () => clearInterval(interval);
  }, []);

  if (!warning) return null;

  return (
    <View style={{ padding: 10 }}>
      <Text style={{ color: "orange", fontWeight: "bold" }}>⚠ {warning}</Text>
    </View>
  );
}
