import { useEffect, useState, useRef } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { Room, RoomEvent } from "livekit-client";
import Constants from "expo-constants";
import { router } from "expo-router";
import { useI18n } from "../i18n";
import { VAR } from "../constants/theme";
import { s } from "../constants/styles";

export default function AudioPlayer({ channelName, userName }) {
  const [connected, setConnected] = useState(false);
  const [live, setLive] = useState(false);
  const [error, setError] = useState(null);
  const [logs, setLogs] = useState([]);

  const roomRef = useRef(null);
  const { t } = useI18n();
  const { LIVEKIT_URL, SERVER_URL } = Constants.expoConfig.extra;

  const log = (msg) => {
    const line = `${new Date().toLocaleTimeString()} – ${msg}`;
    setLogs((prev) => [...prev.slice(-20), line]); // keep last 20 logs
    console.log("📡", msg);
  };

  // -------------------------------------------------------
  // Connect to room
  // -------------------------------------------------------
  const connect = async () => {
    try {
      setError(null);
      setConnected(false);
      setLive(false);
      log("Requesting token…");

      const res = await fetch(
        `${SERVER_URL}/api/livekit/token?room=${channelName}&identity=${encodeURIComponent(
          userName
        )}&role=listener`
      );

      if (!res.ok) throw new Error("Token request failed");
      const { token } = await res.json();

      const room = new Room();
      roomRef.current = room;

      // ---------------------------
      // EVENTS
      // ---------------------------
      room.on(RoomEvent.Connected, () => {
        log("Connected to room");
        setConnected(true);
      });

      room.on(RoomEvent.TrackSubscribed, (track, pub, participant) => {
        if (track.kind === "audio") {
          log(`Audio subscribed from ${participant.identity}`);
          setLive(true);
          // NO attach() in React Native
        }
      });

      room.on(RoomEvent.TrackUnsubscribed, () => {
        log("Audio unsubscribed");
        setLive(false);
      });

      room.on(RoomEvent.Disconnected, () => {
        log("Disconnected");
        setConnected(false);
        setLive(false);
      });

      // ---------------------------
      // CONNECT
      // ---------------------------
      log("Connecting to LiveKit…");
      await room.connect(LIVEKIT_URL, token);

      // Check existing audio (guide already streaming)
      room.remoteParticipants?.forEach((p) => {
        p.tracks?.forEach((pub) => {
          if (pub.track && pub.track.kind === "audio") {
            log("Found existing audio track");
            setLive(true);
          }
        });
      });
    } catch (e) {
      console.log("ERR", e);
      log("Error: " + e.message);
      setError(e.message);
    }
  };

  // -------------------------------------------------------
  // Lifecycle
  // -------------------------------------------------------
  useEffect(() => {
    connect();
    return () => {
      roomRef.current?.disconnect();
      roomRef.current = null;
    };
  }, []);

  // -------------------------------------------------------
  // Retry
  // -------------------------------------------------------
  const retry = () => {
    log("Retrying...");
    roomRef.current?.disconnect();
    roomRef.current = null;
    connect();
  };

  // -------------------------------------------------------
  // Close channel
  // -------------------------------------------------------
  const close = () => {
    roomRef.current?.disconnect();
    router.push("/");
  };

  // -------------------------------------------------------
  // UI
  // -------------------------------------------------------
  return (
    <View style={{ padding: 20 }}>
      <View style={s.statusCard}>
        {!connected && !error && (
          <Text style={s.statusBig}>{t("audio.connecting")}…</Text>
        )}

        {connected && !live && !error && (
          <Text style={s.statusBig}>{t("audio.waitGuide")}</Text>
        )}

        {connected && live && !error && (
          <Text style={s.statusBig}>{t("audio.nowLive")}</Text>
        )}

        {error && (
          <View style={s.errorBox}>
            <Text style={s.errorTitle}>⚠ {t("audio.error")}</Text>
            <Text style={s.errorMsg}>{error}</Text>
          </View>
        )}
      </View>

      <View style={s.btnContainer}>
        <Pressable style={s.button} onPress={retry}>
          <Text style={s.buttonText}>{t("audio.retry")}</Text>
        </Pressable>

        <Pressable style={s.buttonDanger} onPress={close}>
          <Text style={s.buttonText}>{t("audio.close")}</Text>
        </Pressable>
      </View>

      <View style={s.logBox}>
        <Text style={s.logTitle}>{t("audio.debug")}</Text>
        {logs.map((line, idx) => (
          <Text key={idx} style={s.logLine}>
            {line}
          </Text>
        ))}
      </View>
    </View>
  );
}

