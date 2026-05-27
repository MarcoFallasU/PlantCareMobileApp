import { Feather } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useAppTheme } from "@/theme/designSystem";

interface AppHeaderProps {
  title: string;
  subtitle?: string;
  action?: {
    icon: keyof typeof Feather.glyphMap;
    onPress: () => void;
  };
}

export function AppHeader({ title, subtitle, action }: AppHeaderProps) {
  const theme  = useAppTheme();
  const insets = useSafeAreaInsets();
  const { colors, typography, spacing } = theme;

  const s = StyleSheet.create({
    container: {
      backgroundColor: colors.secondary,
      borderBottomWidth: 2,
      borderBottomColor: colors.textPrimary,
      paddingTop: insets.top + spacing.sm,
      paddingBottom: spacing.md,
      paddingHorizontal: spacing.lg,
    },
    accentBar: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: 4,
      backgroundColor: colors.primary,
    },
    row: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    textBlock: {
      flex: 1,
    },
    title: {
      fontFamily: typography.fontFamilyDisplay,
      fontSize: typography.titleMd,
      color: colors.textBlackContrast,
      letterSpacing: 0.5,
    },
    subtitle: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightRegular,
      color: colors.textSecondary,
      marginTop: 2,
    },
    actionButton: {
      width: 36,
      height: 36,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      backgroundColor: colors.primary,
      alignItems: "center",
      justifyContent: "center",
      marginLeft: spacing.md,
    },
    actionButtonShadow: {
      position: "absolute",
      top: 4,
      left: 4,
      right: -4,
      bottom: -4,
      backgroundColor: colors.textPrimary,
      opacity: 0.2,
    },
  });

  return (
    <View style={s.container}>
      <View style={s.accentBar} />
      <View style={s.row}>
        <View style={s.textBlock}>
          <Text style={s.title}>{title}</Text>
          {subtitle ? <Text style={s.subtitle}>{subtitle}</Text> : null}
        </View>

        {action ? (
          <View style={{ marginBottom: 4 }}>
            <View style={s.actionButtonShadow} />
            <TouchableOpacity
              style={s.actionButton}
              onPress={action.onPress}
              activeOpacity={0.8}
            >
              <Feather name={action.icon} size={16} color={colors.textOnPrimary} />
            </TouchableOpacity>
          </View>
        ) : null}
      </View>
    </View>
  );
}