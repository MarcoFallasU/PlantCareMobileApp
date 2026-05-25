import { AppTheme } from "@/theme/designSystem";
import { StyleSheet } from "react-native";

export const SHADOW_OFFSET = { x: 4, y: 4 };

export const HEALTH_COLORS: Record<string, string> = {
  great:             "#ffd60a",
  okay:              "#2d5a3d",
  "needs-attention": "#ff6b35",
};

export function usePlantListStyles(theme: AppTheme) {
  const { colors, typography, spacing } = theme;

  return StyleSheet.create({
    root: {
      flex: 1,
      backgroundColor: colors.background,
    },
    scroll: {
      flex: 1,
    },
    content: {
      paddingHorizontal: spacing.lg,
      paddingBottom: spacing.xxl + 80,
      paddingTop: spacing.lg,
      gap: spacing.lg,
    },
    centered: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.background,
    },
    errorText: {
      color: colors.error,
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      textAlign: "center",
      marginBottom: spacing.md,
    },
    retryText: {
      color: colors.accent,
      fontFamily: typography.fontFamily,
      fontWeight: typography.weightBold,
      fontSize: typography.bodyMd,
    },

    searchWrapper: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.surface,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      paddingHorizontal: spacing.md,
      gap: spacing.sm,
    },
    searchInput: {
      flex: 1,
      height: 44,
      fontSize: typography.bodyMd,
      fontFamily: typography.fontFamily,
      fontWeight: typography.weightRegular,
      color: colors.textPrimary,
      padding: 0,
    },

    filterRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.sm,
    },
    filterScroll: {
      flex: 1,
    },
    filterScrollContent: {
      gap: spacing.sm,
      paddingBottom: 2,
    },
    filterChip: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      backgroundColor: colors.surface,
    },
    filterChipActive: {
      backgroundColor: colors.primary,
    },
    filterChipText: {
      fontSize: typography.caption,
      fontFamily: typography.fontFamily,
      fontWeight: typography.weightMedium,
      color: colors.textPrimary,
    },
    filterChipTextActive: {
      fontWeight: typography.weightBold,
      color: colors.textOnPrimary,
    },

    grid: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: spacing.lg,
    },

    emptyWrapper: {
      marginBottom: SHADOW_OFFSET.y,
    },
    emptyShadow: {
      position: "absolute",
      top: SHADOW_OFFSET.y,
      left: SHADOW_OFFSET.x,
      right: -SHADOW_OFFSET.x,
      bottom: -SHADOW_OFFSET.y,
      backgroundColor: colors.textPrimary,
      opacity: 0.12,
    },
    emptyCard: {
      backgroundColor: colors.surface,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      padding: spacing.xxl,
      alignItems: "center",
      gap: spacing.md,
    },
    emptyIconBox: {
      width: 56,
      height: 56,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      backgroundColor: colors.container,
      alignItems: "center",
      justifyContent: "center",
    },
    emptyTitle: {
      fontSize: typography.bodyLg,
      fontFamily: typography.fontFamily,
      fontWeight: typography.weightBold,
      color: colors.textPrimary,
    },
    emptySubtitle: {
      fontSize: typography.caption,
      fontFamily: typography.fontFamily,
      fontWeight: typography.weightRegular,
      color: colors.textSecondary,
      textAlign: "center",
    },
  });
}

export type PlantListStyles = ReturnType<typeof usePlantListStyles>;