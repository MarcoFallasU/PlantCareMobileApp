import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, TouchableOpacity } from "react-native";
import { useAppTheme } from "@/theme/designSystem";

interface PaperToggleProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
}

export function PaperToggle({ value, onValueChange }: PaperToggleProps) {
  const { colors } = useAppTheme();
  const translateX = useRef(new Animated.Value(value ? 22 : 2)).current;

  useEffect(() => {
    Animated.spring(translateX, {
      toValue: value ? 22 : 2,
      useNativeDriver: true,
      stiffness: 500,
      damping: 30,
    }).start();
  }, [value]);

  const s = StyleSheet.create({
    track: {
      width: 52,
      height: 30,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      backgroundColor: value ? colors.primary : colors.container,
      justifyContent: "center",
    },
    thumb: {
      width: 20,
      height: 20,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      backgroundColor: colors.surface,
    },
  });

  return (
    <TouchableOpacity
      onPress={() => onValueChange(!value)}
      activeOpacity={0.8}
    >
      <Animated.View style={s.track}>
        <Animated.View style={[s.thumb, { transform: [{ translateX }] }]} />
      </Animated.View>
    </TouchableOpacity>
  );
}