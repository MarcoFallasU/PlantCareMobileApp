import { AppTheme } from "@/theme/designSystem";
import { StyleSheet } from "react-native";

export const SHADOW_OFFSET = { x: 4, y: 4 };

export const HEALTH_COLORS: Record<string, string> = {
  great:             "#22c55e",
  okay:              "#FFD500",
  "needs-attention": "#E5484D",
};

export const HEALTH_LABELS: Record<string, string> = {
  great:             "✓ Saludable",
  okay:              "~ Estable",
  "needs-attention": "! Atención",
};

export function usePlantListStyles(theme: AppTheme) {
  const { colors, typography, spacing } = theme;

  return StyleSheet.create({
    scroll: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      paddingHorizontal: spacing.lg,
      paddingBottom: spacing.xxl + 80,
      gap: spacing.lg,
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
      color: colors.textOnSurface,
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
      color: colors.textOnSurface,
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

    cardWrapper: {
      width: "47%",
    },
    cardShadow: {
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
      overflow: "hidden",
    },
    cardAlt: {
      backgroundColor: colors.container,
    },
    plantImage: {
      width: "100%",
      aspectRatio: 1,
      backgroundColor: colors.container,
      borderBottomWidth: 2,
      borderBottomColor: colors.textPrimary,
    },
    cardBody: {
      padding: spacing.sm,
      gap: spacing.xs,
    },
    plantName: {
      fontSize: typography.bodyMd,
      fontFamily: typography.fontFamily,
      fontWeight: typography.weightBold,
      color: colors.textOnSurface,
      letterSpacing: -0.2,
    },
    plantSpecies: {
      fontSize: typography.caption,
      fontFamily: typography.fontFamily,
      fontWeight: typography.weightMedium,
      color: colors.accent,
    },
    cardDivider: {
      borderTopWidth: 1,
      borderStyle: "dashed",
      borderColor: colors.textPrimary,
      opacity: 0.3,
    },
    cardFooter: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    lastWateredRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 3,
    },
    lastWateredText: {
      fontSize: typography.caption - 1,
      fontFamily: typography.fontFamily,
      fontWeight: typography.weightRegular,
      color: colors.textSecondary,
    },
    healthDot: {
      width: 8,
      height: 8,
      borderWidth: 1.5,
      borderColor: colors.textPrimary,
    },
    menuTrigger: {
      position: "absolute",
      top: spacing.xs,
      right: spacing.xs,
      width: 28,
      height: 28,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.container,
      zIndex: 1,
    },

    menuOverlay: {
      flex: 1,
      backgroundColor: "transparent",
    },
    dropdown: {
      backgroundColor: colors.surface,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      minWidth: 140,
      overflow: "hidden",
    },
    dropdownShadow: {
      position: "absolute",
      top: SHADOW_OFFSET.y,
      left: SHADOW_OFFSET.x,
      right: -SHADOW_OFFSET.x,
      bottom: -SHADOW_OFFSET.y,
      backgroundColor: colors.textPrimary,
      opacity: 0.2,
    },
    dropdownItem: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.sm,
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.md,
    },
    dropdownItemDelete: {
      borderTopWidth: 1,
      borderStyle: "dashed",
      borderColor: colors.textPrimary,
    },
    dropdownText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      fontWeight: typography.weightMedium,
      color: colors.textOnSurface,
    },
    dropdownTextDelete: {
      color: colors.error,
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
      opacity: 0.2,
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
      color: colors.textOnSurface,
    },
    emptySubtitle: {
      fontSize: typography.caption,
      fontFamily: typography.fontFamily,
      fontWeight: typography.weightRegular,
      color: colors.textSecondary,
      textAlign: "center",
    },

    centered: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      padding: spacing.xxl,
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
  });
}

export type PlantListStyles = ReturnType<typeof usePlantListStyles>;