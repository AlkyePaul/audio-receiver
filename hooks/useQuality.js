import { useEffect, useState } from "react";
import { RoomEvent, ConnectionQuality } from "livekit-client";

function mapQualityEnum(q) {
  switch (q) {
    case ConnectionQuality.Excellent: return "excellent";
    case ConnectionQuality.Good: return "good";
    case ConnectionQuality.Poor: return "poor";
    default: return "unknown";
  }
}

export function useLiveKitConnectionQuality(roomRef, connected) {
  const [quality, setQuality] = useState("unknown");

  useEffect(() => {
    if (!connected) return;
    const room = roomRef.current;
    if (!room) return;

    function findHostParticipant() {
      const remotes = Array.from(room.remoteParticipants.values());
      const host = remotes.find((p) => p.audioTracks.size > 0);
      return host || null;
    }

    function updateQualityFromHost() {
      const host = findHostParticipant();
      if (!host) return;

      const q = mapQualityEnum(host.connectionQuality);
      setQuality(q);
      console.log("HOST QUALITY:", q, "| host:", host.identity);
    }

    const onQualityChanged = (participant) => {
      if (participant.isLocal) return;
      if (participant.audioTracks.size === 0) return;
      updateQualityFromHost();
    };

    const onParticipantConnected = () => {
      updateQualityFromHost();
    };

    room.on(RoomEvent.ConnectionQualityChanged, onQualityChanged);
    room.on(RoomEvent.ParticipantConnected, onParticipantConnected);

    // Initial scan
    updateQualityFromHost();

    return () => {
      room.off(RoomEvent.ConnectionQualityChanged, onQualityChanged);
      room.off(RoomEvent.ParticipantConnected, onParticipantConnected);
    };
  }, [connected, roomRef]);

  return quality;
}
