import React, { useEffect } from "react";
import { View, Pressable, StyleSheet, useWindowDimensions } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, { useAnimatedStyle, useSharedValue, withSpring, runOnJS } from "react-native-reanimated";

export default function BottomSheet({ visible, onClose, children, initialSnap = 0.5 }) {
  const { height } = useWindowDimensions();
  const maxTranslateY = height; // fully hidden
  const openTranslateY = Math.max(0, height * (1 - initialSnap));

  const translateY = useSharedValue(maxTranslateY);

  useEffect(() => {
    if (visible) {
      translateY.value = withSpring(openTranslateY, { damping: 20, stiffness: 200 });
    } else {
      translateY.value = withSpring(maxTranslateY, { damping: 20, stiffness: 200 });
    }
  }, [visible, openTranslateY, maxTranslateY, translateY]);

  const close = () => {
    if (onClose) onClose();
  };

  const pan = Gesture.Pan()
    .onUpdate((e) => {
      const next = Math.min(maxTranslateY, Math.max(openTranslateY, translateY.value + e.changeY));
      translateY.value = next;
    })
    .onEnd(() => {
      const threshold = openTranslateY + (maxTranslateY - openTranslateY) * 0.25;
      if (translateY.value > threshold) {
        translateY.value = withSpring(maxTranslateY, { damping: 20, stiffness: 200 }, () => {
          runOnJS(close)();
        });
      } else {
        translateY.value = withSpring(openTranslateY, { damping: 20, stiffness: 200 });
      }
    });

  const backdropStyle = useAnimatedStyle(() => {
    const opacity = 1 - (translateY.value - openTranslateY) / (maxTranslateY - openTranslateY);
    return { opacity };
  });

  const sheetStyle = useAnimatedStyle(() => ({ transform: [{ translateY: translateY.value }] }));

  if (!visible) {
    // Keep mount around for animation start, but hide backdrop press blocker when not visible
  }

  return (
    <View pointerEvents={visible ? "auto" : "none"} style={StyleSheet.absoluteFill}>
      <Animated.View style={[styles.backdrop, backdropStyle]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={close} />
      </Animated.View>

      <GestureDetector gesture={pan}>
        <Animated.View style={[styles.sheet, { height: height }, sheetStyle]}>
          <View style={styles.handle} />
          <View style={styles.content}>{children}</View>
        </Animated.View>
      </GestureDetector>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  sheet: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#fff",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: "hidden",
  },
  handle: {
    alignSelf: "center",
    width: 40,
    height: 4,
    borderRadius: 999,
    backgroundColor: "#e5e7eb",
    marginVertical: 8,
  },
  content: {
    paddingBottom: 24,
  },
});
