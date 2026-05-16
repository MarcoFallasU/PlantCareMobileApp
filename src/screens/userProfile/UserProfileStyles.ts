import { useAppTheme } from "@/theme/designSystem";
import { StyleSheet } from "react-native";

const SW = { x: 4, y: 4 };

export function useProfilesStyles() {
  const { colors, typography, spacing } = useAppTheme();

  return StyleSheet.create({

    root: {
      flex: 1,
      backgroundColor: colors.background,
    },

    centered: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.background,
    },

    content: {
      paddingHorizontal: spacing.lg,
      paddingBottom: spacing.xxl + 80,
      gap: spacing.md,
    },

    headerAnimated: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 20,
      backgroundColor: colors.secondary,
      borderBottomWidth: 2,
      borderBottomColor: colors.textPrimary,
      overflow: "hidden",
    },
    headerAccentBar: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: 4,
      backgroundColor: colors.primary,
    },

    headerCompactTitle: {
      position: "absolute",
      left: 0,
      right: 0,
      alignItems: "center",
    },

    headerAvatarWrapper: {
      position: "absolute",
      left: spacing.lg,
    },
    avatarShadow: {
      position: "absolute",
      top: SW.y,
      left: SW.x,
      right: -SW.x,
      bottom: -SW.y,
      backgroundColor: colors.textPrimary,
      opacity: 0.4,
    },
    headerAvatar: {
      borderWidth: 2,
      borderColor: colors.primary,
      backgroundColor: colors.container,
    },
    avatarRachaBadge: {
      position: "absolute",
      bottom: -6,
      right: -6,
      backgroundColor: colors.primary,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      paddingHorizontal: spacing.xs,
      paddingVertical: 1,
    },
    avatarRachaBadgeText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption - 1,
      fontWeight: typography.weightBold,
      color: colors.textOnPrimary,
    },

    headerExpandedInfo: {
      position: "absolute",
      gap: spacing.xs,
    },

    tabBarAnimated: {
      position: "absolute",
      left: 0,
      right: 0,
      zIndex: 10,
      backgroundColor: colors.surface,
      borderBottomWidth: 2,
      borderBottomColor: colors.textPrimary,
    },

    name: {
      fontFamily: typography.fontFamily,
      fontSize: typography.titleSm,
      fontWeight: typography.weightBold,
      color: colors.textOnSurface,
      letterSpacing: -0.4,
    },
    nickname: {
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      fontWeight: typography.weightRegular,
      color: colors.accent,
      letterSpacing: 0.1,
    },

    statsRow: {
      flexDirection: "row",
      gap: spacing.sm,
    },
    statCard: {
      flex: 1,
      marginBottom: SW.y,
    },
    statCardShadow: {
      position: "absolute",
      top: SW.y,
      left: SW.x,
      right: -SW.x,
      bottom: -SW.y,
      backgroundColor: colors.textPrimary,
      opacity: 0.2,
    },
    statCardInner: {
      backgroundColor: colors.surface,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      paddingVertical: spacing.lg,
      alignItems: "center",
      gap: spacing.xs,
    },
    touchableStatCard: {
      flex: 1,
      marginBottom: SW.y,
    },
    touchableStatCardInner: {
      backgroundColor: colors.primary,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      paddingVertical: spacing.lg,
      alignItems: "center",
      gap: spacing.xs,
    },
    statNumber: {
      fontFamily: typography.fontFamily,
      fontSize: typography.titleSm,
      fontWeight: typography.weightBold,
      color: colors.textOnSurface,
      letterSpacing: -0.5,
    },
    statNumberOnPrimary: {
      fontFamily: typography.fontFamily,
      fontSize: typography.titleSm,
      fontWeight: typography.weightBold,
      color: colors.textOnPrimary,
      letterSpacing: -0.5,
    },
    statLabel: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightMedium,
      color: colors.textSecondary,
    },
    touchableStatLabel: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightMedium,
      color: colors.textOnPrimary,
      opacity: 0.8,
    },

    editProfileButton: {
      marginBottom: SW.y,
    },
    editProfileButtonShadow: {
      position: "absolute",
      top: SW.y,
      left: SW.x,
      right: -SW.x,
      bottom: -SW.y,
      backgroundColor: colors.textPrimary,
      opacity: 0.2,
    },
    editProfileButtonInner: {
      backgroundColor: colors.primary,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      paddingVertical: spacing.md,
      alignItems: "center",
    },
    editProfileButtonText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      fontWeight: typography.weightBold,
      color: colors.textOnPrimary,
    },

    badgesRow: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: spacing.sm,
    },
    badge: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
      borderWidth: 2,
      borderColor: colors.textPrimary,
    },
    badgeFilled: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      backgroundColor: colors.accent,
    },
    badgeSecondary: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      backgroundColor: colors.primary,
    },
    badgeOutline: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      backgroundColor: colors.surface,
    },
    badgeText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightBold,
      color: colors.textOnPrimary,
    },
    badgeTextOnSecondary: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightBold,
      color: colors.textOnPrimary,
    },
    badgeTextOutline: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightBold,
      color: colors.textOnSurface,
    },

    card: {
      marginBottom: SW.y,
    },
    cardShadow: {
      position: "absolute",
      top: SW.y,
      left: SW.x,
      right: -SW.x,
      bottom: -SW.y,
      backgroundColor: colors.textPrimary,
      opacity: 0.2,
    },
    cardInner: {
      backgroundColor: colors.surface,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      padding: spacing.lg,
      gap: spacing.sm,
    },
    cardTitle: {
      fontFamily: typography.fontFamily,
      fontSize: typography.titleSm,
      fontWeight: typography.weightBold,
      color: colors.textOnSurface,
      letterSpacing: -0.4,
    },
    cardDivider: {
      borderTopWidth: 1,
      borderStyle: "dashed",
      borderColor: colors.textPrimary,
      opacity: 0.3,
    },
    cardText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      fontWeight: typography.weightRegular,
      color: colors.textSecondary,
      lineHeight: typography.bodyMd * 1.65,
    },

    infoRow: {
      marginBottom: SW.y,
    },
    infoRowShadow: {
      position: "absolute",
      top: SW.y,
      left: SW.x,
      right: -SW.x,
      bottom: -SW.y,
      backgroundColor: colors.textPrimary,
      opacity: 0.2,
    },
    infoRowInner: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.surface,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      padding: spacing.md,
      gap: spacing.md,
    },
    infoRowIconWrap: {
      width: 40,
      height: 40,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      alignItems: "center",
      justifyContent: "center",
    },
    infoRowIconWrapSecondary: {
      backgroundColor: colors.secondary,
    },
    infoRowIconWrapSpecial: {
      backgroundColor: colors.accent,
    },
    infoRowText: {
      flex: 1,
      gap: 2,
    },
    infoRowEmoji: {
      fontSize: 18,
    },

    tagsWrap: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: spacing.sm,
      marginTop: spacing.xs,
    },
    tag: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs + 2,
      backgroundColor: colors.accent,
      borderWidth: 2,
      borderColor: colors.textPrimary,
    },
    tagText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightBold,
      color: colors.textOnSurface,
      letterSpacing: 0.3,
    },

    activityItem: {
      marginBottom: spacing.sm + SW.y,
    },
    activityItemShadow: {
      position: "absolute",
      top: SW.y,
      left: SW.x,
      right: -SW.x,
      bottom: -SW.y,
      backgroundColor: colors.textPrimary,
      opacity: 0.2,
    },
    activityItemInner: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.surface,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      padding: spacing.md,
      gap: spacing.md,
    },
    activityThumb: {
      width: 48,
      height: 48,
      borderWidth: 2,
      borderColor: colors.textPrimary,
    },
    activityIconWrap: {
      width: 48,
      height: 48,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      alignItems: "center",
      justifyContent: "center",
    },
    activityIconWrapWatering: {
      backgroundColor: colors.secondary,
    },
    activityIconWrapPlant: {
      backgroundColor: colors.accent + "40",
    },
    activityEmoji: {
      fontSize: 22,
    },
    activityTextWrap: {
      flex: 1,
    },
    activityTitle: {
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      fontWeight: typography.weightBold,
      color: colors.textOnSurface,
    },
    activitySubtitle: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightRegular,
      color: colors.textSecondary,
      marginTop: spacing.xs,
    },
    activityDot: {
      width: 10,
      height: 10,
      borderWidth: 2,
      borderColor: colors.textPrimary,
    },
    activityDotWatering: {
      backgroundColor: colors.secondary,
    },
    activityDotPlant: {
      backgroundColor: colors.accent,
    },
    activityDotPhoto: {
      backgroundColor: colors.primary,
    },
  });
}

export type ProfilesStyles = ReturnType<typeof useProfilesStyles>;