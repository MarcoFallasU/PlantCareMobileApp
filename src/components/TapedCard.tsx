import { useAppTheme } from "@/theme/designSystem";
import React from "react";
import { StyleSheet, Text, View, ViewStyle } from "react-native";

const SHADOW_OFFSET = { x: 3, y: 3 };

interface BrutalistCardProps {
  title?: string;
  rotation?: number;
  style?: ViewStyle;
  children: React.ReactNode;
}

export function TapedCard({
  title,
  rotation = 1,
  style,
  children,
}: BrutalistCardProps) {
  const { colors, typography, spacing } = useAppTheme();

  const s = StyleSheet.create({
    wrapper: {
      marginBottom: SHADOW_OFFSET.y,
    },
    shadow: {
      position: "absolute",
      top: SHADOW_OFFSET.y,
      left: SHADOW_OFFSET.x,
      right: -SHADOW_OFFSET.x,
      bottom: -SHADOW_OFFSET.y,
      backgroundColor: colors.textPrimary,
      opacity: 0.2,
    },
    card: {
      backgroundColor: colors.surface,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      padding: spacing.md,
      transform: [{ rotate: `${rotation}deg` }],
    },
    tape: {
      position: "absolute",
      top: -8,
      alignSelf: "center",
      width: 48,
      height: 16,
      backgroundColor: colors.primary,
      opacity: 0.8,
      borderWidth: 1,
      borderColor: colors.textPrimary,
      transform: [{ rotate: `${-rotation}deg` }],
    },
    title: {
      fontSize: typography.bodyLg,
      fontFamily: typography.fontFamilyDisplay,
      fontWeight: typography.weightBold,
      color: colors.textOnSurface,
      marginTop: spacing.sm,
      marginBottom: spacing.md,
    },
  });

  return (
    <View style={s.wrapper}>
      <View style={s.shadow} />
      <View style={[s.card, style]}>
        <View style={s.tape} />
        {title && <Text style={s.title}>{title}</Text>}
        {children}
      </View>
    </View>
  );
}