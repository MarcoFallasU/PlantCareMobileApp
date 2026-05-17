import { StyleSheet } from "react-native";
import { AppTheme } from "@/theme/designSystem";

export const SHADOW_OFFSET = { x: 4, y: 4 };
export const MINI_ROTATIONS = [-1.2, 1.5, -0.8, 1.0] as const;

export function useHomeStyles(theme: AppTheme) {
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
      gap: spacing.xl,
    },
    centered: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.background,
    },

    sectionHeader: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: spacing.md,
    },
    sectionTitleRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.sm,
    },
    sectionTitle: {
      fontSize: typography.titleSm,
      fontFamily: typography.fontFamily,
      fontWeight: typography.weightBold,
      color: colors.textPrimary,
      letterSpacing: -0.3,
    },
    sectionBadge: {
      paddingHorizontal: spacing.sm,
      paddingVertical: 2,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      backgroundColor: colors.primary,
      transform: [{ rotate: "-1deg" }],
    },
    sectionBadgeText: {
      fontSize: typography.caption - 1,
      fontFamily: typography.fontFamily,
      fontWeight: typography.weightBold,
      color: colors.textOnPrimary,
    },

    addButton: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.xs,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      backgroundColor: colors.secondary,
    },
    addButtonText: {
      fontSize: typography.caption,
      fontFamily: typography.fontFamily,
      fontWeight: typography.weightBold,
      color: colors.textOnSurface,
    },

    paperCardWrapper: {
      marginBottom: SHADOW_OFFSET.y,
    },
    paperCardShadow: {
      position: "absolute",
      top: SHADOW_OFFSET.y,
      left: SHADOW_OFFSET.x,
      right: -SHADOW_OFFSET.x,
      bottom: -SHADOW_OFFSET.y,
      backgroundColor: colors.textPrimary,
      opacity: 0.2,
    },
    paperCard: {
      backgroundColor: colors.surface,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      padding: spacing.md,
    },
    paperCardRotated: {
      transform: [{ rotate: "-0.5deg" }],
    },

    reminderItem: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingVertical: spacing.sm,
    },
    reminderItemBorder: {
      borderBottomWidth: 1,
      borderStyle: "dashed",
      borderColor: colors.textPrimary,
      opacity: 0.25,
    },
    reminderLeft: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.md,
    },
    reminderIconBox: {
      width: 36,
      height: 36,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.primary,
    },
    reminderIconBoxOverdue: {
      backgroundColor: colors.accent,
    },
    reminderPlantName: {
      fontSize: typography.bodyMd,
      fontFamily: typography.fontFamily,
      fontWeight: typography.weightBold,
      color: colors.textPrimary,
    },
    reminderAction: {
      fontSize: typography.caption,
      fontFamily: typography.fontFamily,
      fontWeight: typography.weightRegular,
      color: colors.textSecondary,
    },
    reminderBadge: {
      paddingHorizontal: spacing.sm,
      paddingVertical: 2,
      borderWidth: 1.5,
      borderColor: colors.textPrimary,
      backgroundColor: colors.container,
    },
    reminderBadgeOverdue: {
      backgroundColor: colors.accent,
    },
    reminderBadgeText: {
      fontSize: typography.caption - 1,
      fontFamily: typography.fontFamily,
      fontWeight: typography.weightMedium,
      color: colors.textPrimary,
    },

    ctaWrapper: {
      marginBottom: SHADOW_OFFSET.y,
      transform: [{ rotate: "1deg" }],
    },
    ctaShadow: {
      position: "absolute",
      top: SHADOW_OFFSET.y,
      left: SHADOW_OFFSET.x,
      right: -SHADOW_OFFSET.x,
      bottom: -SHADOW_OFFSET.y,
      backgroundColor: colors.textPrimary,
      opacity: 0.25,
    },
    ctaCard: {
      backgroundColor: colors.secondary,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      padding: spacing.lg,
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.lg,
    },
    ctaTape: {
      position: "absolute",
      top: -8,
      alignSelf: "center",
      width: 48,
      height: 16,
      backgroundColor: colors.primary,
      opacity: 0.85,
      borderWidth: 1,
      borderColor: colors.textPrimary,
      transform: [{ rotate: "-1deg" }],
    },
    ctaIconBox: {
      width: 56,
      height: 56,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      backgroundColor: colors.primary,
      alignItems: "center",
      justifyContent: "center",
    },
    ctaTitle: {
      fontSize: typography.titleSm,
      fontFamily: typography.fontFamily,
      fontWeight: typography.weightBold,
      color: colors.textOnSurface,
    },
    ctaSubtitle: {
      fontSize: typography.caption,
      fontFamily: typography.fontFamily,
      fontWeight: typography.weightRegular,
      color: colors.textSecondary,
      marginTop: 2,
    },

    grid: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: spacing.lg,
    },
    plantCardWrapper: {
      width: "47%",
      marginBottom: SHADOW_OFFSET.y,
    },
    plantCardShadow: {
      position: "absolute",
      top: SHADOW_OFFSET.y,
      left: SHADOW_OFFSET.x,
      right: -SHADOW_OFFSET.x,
      bottom: -SHADOW_OFFSET.y,
      backgroundColor: colors.textPrimary,
      opacity: 0.15,
    },
    plantCard: {
      borderWidth: 2,
      borderColor: colors.textPrimary,
      overflow: "hidden",
    },
    plantImage: {
      width: "100%",
      aspectRatio: 1,
      backgroundColor: colors.container,
      borderBottomWidth: 2,
      borderBottomColor: colors.textPrimary,
    },
    plantCardBody: {
      padding: spacing.sm,
      gap: spacing.xs,
      backgroundColor: colors.surface,
    },
    plantCardBodyAlt: {
      backgroundColor: colors.container,
    },
    plantName: {
      fontSize: typography.bodyMd,
      fontFamily: typography.fontFamily,
      fontWeight: typography.weightBold,
      color: colors.textPrimary,
      letterSpacing: -0.2,
    },
    plantSpecies: {
      fontSize: typography.caption,
      fontFamily: typography.fontFamily,
      fontWeight: typography.weightMedium,
      color: colors.accent,
    },
    plantDivider: {
      borderTopWidth: 1,
      borderStyle: "dashed",
      borderColor: colors.textPrimary,
      opacity: 0.3,
    },
    plantFooter: {
      flexDirection: "row",
      alignItems: "center",
      gap: 3,
    },
    plantLastWatered: {
      fontSize: typography.caption - 1,
      fontFamily: typography.fontFamily,
      color: colors.textSecondary,
    },

    emptyBox: {
      padding: spacing.xl,
      alignItems: "center",
      gap: spacing.sm,
    },
    emptyTitle: {
      fontSize: typography.bodyMd,
      fontFamily: typography.fontFamily,
      fontWeight: typography.weightBold,
      color: colors.textPrimary,
    },
    emptySubtitle: {
      fontSize: typography.caption,
      fontFamily: typography.fontFamily,
      color: colors.textSecondary,
      textAlign: "center",
    },
  });
}

export type HomeStyles = ReturnType<typeof useHomeStyles>;