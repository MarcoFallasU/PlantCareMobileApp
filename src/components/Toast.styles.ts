import { useAppTheme } from "@/theme/designSystem";
import { StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function useToastStyles() {
  const { colors, typography, spacing, radius, mode } = useAppTheme();
  const insets = useSafeAreaInsets();
  const isDark = mode === "dark";

  return StyleSheet.create({
    // Posicionado en la parte superior, sobre todo el contenido
    container: {
      position: "absolute",
      top: insets.top + spacing.sm,
      left: spacing.lg,
      right: spacing.lg,
      zIndex: 999,
      borderRadius: radius.xl,
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.lg,
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.sm,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.25,
      shadowRadius: 12,
      elevation: 12,
    },
    success: {
      backgroundColor: isDark ? "#14532D" : "#DCFCE7",
      borderWidth: 1,
      borderColor: isDark ? "#16A34A" : "#86EFAC",
    },
    error: {
      backgroundColor: isDark ? "#4C0519" : "#FFE4E6",
      borderWidth: 1,
      borderColor: isDark ? colors.error : "#FDA4AF",
    },
    icon: {
      fontSize: 18,
    },
    message: {
      flex: 1,
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      fontWeight: typography.weightMedium,
      color: colors.textPrimary,
    },
    closeButton: {
      paddingHorizontal: spacing.xs,
    },
    closeButtonText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightBold,
      color: colors.textSecondary,
    },
  });
}