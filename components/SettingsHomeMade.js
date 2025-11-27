import React, { useEffect } from "react";
import {
  Modal,
  View,
  Text,
  Pressable,
  StyleSheet,
  Dimensions,
} from "react-native";
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
} from "react-native-gesture-handler";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  interpolate,
  withSpring,
  runOnJS,
} from "react-native-reanimated";
import { useI18n } from "../i18n";
import { VAR } from "../constants/theme";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");

// MUCH BETTER: come from bottom, not mid-screen
const HIDDEN_POSITION = SCREEN_HEIGHT * 0.8;

const CLOSE_THRESHOLD = 140;
const VELOCITY_THRESHOLD = 800;

const SUPPORTED_LOCALES = [
  { code: "it", label: "Italiano" },
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
];

export default function SettingsSheet({ visible, onClose }) {
  const { t, locale, setLocale } = useI18n();

  const translateY = useSharedValue(HIDDEN_POSITION);
  const context = useSharedValue({ startY: 0 });

  // WORKLET: animate only
  const animateCloseWorklet = () => {
    "worklet";
    translateY.value = withSpring(HIDDEN_POSITION, {
      damping: 18,
      stiffness: 160,
    });
  };

  // JS: finalize close
  const finishClose = () => {
    onClose?.();
  };

  // FULL close (called from JS buttons)
  const closeSheet = () => {
    translateY.value = withSpring(
      HIDDEN_POSITION,
      { damping: 18, stiffness: 160 },
      () => runOnJS(finishClose)()
    );
  };

  // PAN gesture
  const pan = Gesture.Pan()
    .onStart(() => {
      context.value = { startY: translateY.value };
    })
    .onUpdate((e) => {
      translateY.value = Math.max(0, context.value.startY + e.translationY);
    })
    .onEnd((e) => {
      const shouldClose =
        translateY.value > CLOSE_THRESHOLD ||
        e.velocityY > VELOCITY_THRESHOLD;

      if (shouldClose) {
        animateCloseWorklet();
        runOnJS(finishClose)();
      } else {
        translateY.value = withSpring(0);
      }
    });

  // Animated styles
  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: interpolate(translateY.value, [0, HIDDEN_POSITION], [1, 0]),
  }));

  // OPEN ANIMATION (cleaned)
  useEffect(() => {
    if (visible) {
      translateY.value = HIDDEN_POSITION;
      translateY.value = withSpring(0, {
        damping: 38,
        stiffness: 180,
      });
    }
  }, [visible]);

  return (
    <Modal visible={visible} animationType="none" transparent onRequestClose={closeSheet}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        {/* Backdrop */}
        <Animated.View style={[styles.backdrop, backdropStyle]}>
          <Pressable onPress={closeSheet} style={StyleSheet.absoluteFill} />
        </Animated.View>

        {/* Sheet */}
        <GestureDetector gesture={pan}>
          <Animated.View style={[styles.sheet, sheetStyle]}>
            <View style={styles.dragArea}>
              <View style={styles.handle} />
            </View>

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
                      closeSheet();
                    }}
                    style={[
                      styles.langChip,
                      active && styles.langChipActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.langChipText,
                        active && styles.langChipTextActive,
                      ]}
                    >
                      {lng.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Pressable onPress={closeSheet} style={styles.closeButton}>
              <Text style={styles.closeButtonText}>Close</Text>
            </Pressable>
          </Animated.View>
        </GestureDetector>
      </GestureHandlerRootView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  sheet: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,

    backgroundColor: "#fff",
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,

    paddingHorizontal: VAR.lg,
    paddingTop: VAR.lg,
    paddingBottom: VAR.xl * 1.5, // more space

    minHeight: SCREEN_HEIGHT * 0.45, // 💥 Sheet looks larger / taller
  },
  dragArea: {
    paddingVertical: 10,
  },
  handle: {
    alignSelf: "center",
    width: 40,
    height: 5,
    borderRadius: 999,
    backgroundColor: "#d1d5db",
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
  },
  closeButtonText: {
    color: "white",
    fontWeight: "600",
  },
});
