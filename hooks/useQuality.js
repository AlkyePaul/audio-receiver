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

      // 🎯 Host = the only participant publishing audio
      const host = remotes.find((p) => p.audioTracks.size > 0);

      return host || null;
    }

    function updateQualityFromHost() {
      const host = findHostParticipant();
      if (!host) return;

      const q = mapQualityEnum(host.connectionQuality);
      setQuality(q);
      console.log("📶 HOST QUALITY:", q, "| host:", host.identity);
    }

    room.on(RoomEvent.ConnectionQualityChanged, (participant, q) => {
      if (participant.isLocal) return;
      if (participant.audioTracks.size === 0) return; // skip ghost participants
      updateQualityFromHost();
    });

    room.on(RoomEvent.ParticipantConnected, () => {
      updateQualityFromHost();
    });

    room.on("room-connected", () => {
      updateQualityFromHost();
    });

    // Initial scan
    updateQualityFromHost();

    return () => {
      room.off(RoomEvent.ConnectionQualityChanged);
      room.off(RoomEvent.ParticipantConnected);
      room.off("room-connected");
    };
  }, [connected]);

  return quality;
}
