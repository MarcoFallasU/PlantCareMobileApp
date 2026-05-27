import { useAppTheme } from "@/theme/designSystem";
import { useMemo } from "react";
import { StyleSheet } from "react-native";

export function useInputTextStyles() {
  const { colors, typography, spacing, radius, mode } = useAppTheme();
  const isDark = mode === "dark";

  return useMemo(() => StyleSheet.create({
    wrapper: {
      gap: spacing.xs,
    },
    label: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightMedium,
      color: colors.textSecondary,
      letterSpacing: 0.2,
    },
    inputContainer: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: isDark ? colors.surface : "#FFFFFF",
      borderRadius: radius.lg,
      borderWidth: 1.5,
      borderColor: isDark ? colors.primary + "30" : colors.primary + "20",
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.md,
      gap: spacing.sm,
    },
    inputContainerFocused: {
      borderColor: colors.primary,
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.25,
      shadowRadius: 8,
      elevation: 4,
    },
    inputContainerError: {
      borderColor: colors.error,
      shadowColor: colors.error,
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.2,
      shadowRadius: 6,
      elevation: 2,
    },
    icon: {
      fontSize: 16,
    },
    input: {
      flex: 1,
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      fontWeight: typography.weightRegular,
      color: colors.textPrimary,
      padding: 0,
    },
    inputMultiline: {
      height: 80,
      textAlignVertical: "top",
    },
    errorText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightMedium,
      color: colors.error,
      letterSpacing: 0.1,
    },
  }), [colors, typography, spacing, radius, isDark]);
}