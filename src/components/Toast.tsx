import React, { useEffect, useRef } from "react";
import { Animated, Dimensions, Image, TouchableOpacity, Vibration } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ToastState } from "@/hooks/useToast";
import { useAppTheme } from "@/theme/designSystem";
import { makeToastStyles } from "./Toast.styles";

// ─── Assets ───────────────────────────────────────────────────────────────────
import { ImageSourcePropType } from "react-native";

const IMAGES: Record<ToastState["type"], ImageSourcePropType> = {
  success: require("@/theme/toast_success.png"),
  error: require("@/theme/toast_error.png"),
};

// ─── Props ────────────────────────────────────────────────────────────────────

interface ToastProps {
  toast: ToastState;
  onHide: () => void;
}

// ─── Componente ───────────────────────────────────────────────────────────────

export function Toast({ toast, onHide }: ToastProps) {
  const theme = useAppTheme();
  const insets = useSafeAreaInsets();
  const { height } = Dimensions.get("window");
  const styles = makeToastStyles(theme);

  const scale = useRef(new Animated.Value(0.1)).current;
  const translateX = useRef(new Animated.Value(40)).current;
  const translateY = useRef(new Animated.Value(40)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (toast.visible) {
      Vibration.vibrate(80);
      Animated.parallel([
        Animated.spring(scale, { toValue: 1, useNativeDriver: true, tension: 120, friction: 8 }),
        Animated.spring(translateX, { toValue: 0, useNativeDriver: true, tension: 120, friction: 8 }),
        Animated.spring(translateY, { toValue: 0, useNativeDriver: true, tension: 120, friction: 8 }),
        Animated.timing(opacity, { toValue: 1, duration: 150, useNativeDriver: true }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.spring(scale, { toValue: 0.1, useNativeDriver: true, tension: 150, friction: 10 }),
        Animated.spring(translateX, { toValue: 40, useNativeDriver: true, tension: 150, friction: 10 }),
        Animated.spring(translateY, { toValue: 40, useNativeDriver: true, tension: 150, friction: 10 }),
        Animated.timing(opacity, { toValue: 0, duration: 200, useNativeDriver: true }),
      ]).start();
    }
  }, [toast.visible]);

  return (
    <Animated.View
      style={[
        styles.container,
        { bottom: height * 0.4 },
        { transform: [{ scale }, { translateX }, { translateY }], opacity },
      ]}
      pointerEvents={toast.visible ? "auto" : "none"}
    >
      <TouchableOpacity onPress={onHide} activeOpacity={0.75}>
        <Image
          source={IMAGES[toast.type]}
          style={styles.image}
          resizeMode="contain"
        />
      </TouchableOpacity>
    </Animated.View>
  );
}