import { View, Text } from "react-native";
import { useLiveKitConnectionQuality } from "../hooks/useQuality";

export default function NetworkQualityLiveKit({ roomRef, connected }) {
  const quality = useLiveKitConnectionQuality(roomRef, connected);

  if (quality === "excellent") return null;

  const colorMap = {
    excellent: "#065f46",
    good: "#15803d",
    poor: "#b45309",
    unknown: "#6b7280",
  };

  return (
    <View style={{
      backgroundColor: "#fff7ed",
      borderLeftWidth: 4,
      borderColor: colorMap[quality],
      padding: 10,
      borderRadius: 8,
      marginVertical: 6
    }}>
      <Text style={{ fontWeight: "bold", color: colorMap[quality] }}>
        📡 Network: {quality.toUpperCase()}
      </Text>
    </View>
  );
}
