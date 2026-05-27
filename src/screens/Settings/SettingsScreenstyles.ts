import { AppTheme } from "@/theme/designSystem";
import { StyleSheet } from "react-native";

export const SW = { x: 4, y: 4 };

export function useSettingsStyles(theme: AppTheme) {
  const { colors, typography, spacing } = theme;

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
    scroll: {
      flex: 1,
    },
    content: {
      paddingHorizontal: spacing.lg,
      paddingBottom: spacing.xxl + 80,
      paddingTop: spacing.lg,
      gap: spacing.xl,
    },

    profileHeader: {
      backgroundColor: colors.secondary,
      borderBottomWidth: 2,
      borderBottomColor: colors.textPrimary,
      paddingHorizontal: spacing.lg,
      paddingBottom: spacing.lg,
    },
    profileHeaderAccent: {
      height: 4,
      backgroundColor: colors.primary,
      marginBottom: spacing.lg,
    },
    profileRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.lg,
    },
    avatarWrapper: {
      marginBottom: SW.y,
    },
    avatarShadow: {
      position: "absolute",
      top: SW.y,
      left: SW.x,
      right: -SW.x,
      bottom: -SW.y,
      backgroundColor: colors.textPrimary,
      opacity: 0.3,
    },
    avatar: {
      width: 80,
      height: 80,
      backgroundColor: colors.accent,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      alignItems: "center",
      justifyContent: "center",
    },
    profileInfo: {
      flex: 1,
    },
    profileName: {
      fontFamily: typography.fontFamilyDisplay,
      fontSize: typography.titleSm,
      color: colors.textBlackContrast,
      letterSpacing: 0.5,
    },
    profileSince: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      color: colors.textBlackContrast,
      opacity: 0.8,
      marginTop: 2,
      marginBottom: spacing.sm,
    },
    badgesRow: {
      flexDirection: "row",
      gap: spacing.sm,
    },
    badge: {
      paddingHorizontal: spacing.sm,
      paddingVertical: 2,
      borderWidth: 2,
      borderColor: colors.textPrimary,
    },
    badgePrimary: {
      backgroundColor: colors.primary,
    },
    badgeAccent: {
      backgroundColor: colors.accent,
    },
    badgeText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption - 1,
      fontWeight: typography.weightBold,
      color: colors.textOnPrimary,
    },

    sectionTitle: {
      fontFamily: typography.fontFamilyDisplay,
      fontSize: typography.titleSm,
      color: colors.textPrimary,
      letterSpacing: 0.5,
      marginBottom: spacing.md,
    },

    cardWrapper: {
      marginBottom: SW.y,
    },
    cardShadow: {
      position: "absolute",
      top: SW.y,
      left: SW.x,
      right: -SW.x,
      bottom: -SW.y,
      backgroundColor: colors.textPrimary,
      opacity: 0.18,
    },
    card: {
      backgroundColor: colors.surface,
      borderWidth: 2,
      borderColor: colors.textPrimary,
    },
    cardRotated1: {
      transform: [{ rotate: "0.5deg" }],
    },
    cardRotated2: {
      transform: [{ rotate: "-0.5deg" }],
    },
    cardRotated3: {
      transform: [{ rotate: "1deg" }],
    },

    achievementsRow: {
      flexDirection: "row",
      justifyContent: "space-around",
      padding: spacing.lg,
    },
    achievementItem: {
      alignItems: "center",
      gap: spacing.sm,
    },
    achievementItemDisabled: {
      opacity: 0.4,
    },
    achievementIconWrapper: {
      marginBottom: SW.y / 2,
    },
    achievementIconShadow: {
      position: "absolute",
      top: SW.y / 2,
      left: SW.x / 2,
      right: -SW.x / 2,
      bottom: -SW.y / 2,
      backgroundColor: colors.textPrimary,
      opacity: 0.2,
    },
    achievementIcon: {
      width: 56,
      height: 56,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.primary,
    },
    achievementIconInactive: {
      backgroundColor: colors.container,
    },
    achievementLabel: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption - 1,
      fontWeight: typography.weightMedium,
      color: colors.textPrimary,
      textAlign: "center",
    },

    streakCard: {
      backgroundColor: colors.secondary,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      padding: spacing.lg,
      transform: [{ rotate: "1deg" }],
    },
    streakTape: {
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
    streakRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    streakTitle: {
      fontFamily: typography.fontFamilyDisplay,
      fontSize: typography.titleSm,
      color: colors.textBlackContrast,
      letterSpacing: 0.5,
    },
    streakSubtitle: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      color: colors.textBlackContrast,
      opacity: 0.8,
      marginTop: 2,
    },
    streakNumber: {
      fontFamily: typography.fontFamilyDisplay,
      fontSize: typography.titleLg + 8,
      color: colors.primary,
      letterSpacing: -1,
    },
    streakDaysLabel: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption - 1,
      color: colors.textBlackContrast,
      opacity: 0.8,
      textAlign: "right",
    },
    streakBars: {
      flexDirection: "row",
      gap: spacing.xs,
      marginTop: spacing.md,
    },
    streakBar: {
      flex: 1,
      height: 12,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      backgroundColor: colors.accent,
    },
    streakBarEmpty: {
      backgroundColor: colors.container,
    },

    menuItem: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      padding: spacing.lg,
      borderBottomWidth: 1,
      borderStyle: "dashed",
      borderBottomColor: colors.textPrimary,
    },
    menuItemLast: {
      borderBottomWidth: 0,
    },
    menuItemLeft: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.md,
    },
    menuItemIcon: {
      width: 40,
      height: 40,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      backgroundColor: colors.container,
      alignItems: "center",
      justifyContent: "center",
    },
    menuItemLabel: {
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      fontWeight: typography.weightMedium,
      color: colors.textPrimary,
    },

    appInfo: {
      alignItems: "center",
      paddingTop: spacing.md,
      gap: spacing.xs,
    },
    appInfoText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      color: colors.textSecondary,
    },

    panelOverlay: {
      flex: 1,
      backgroundColor: colors.background,
    },
    panelHeader: {
      borderBottomWidth: 2,
      borderBottomColor: colors.textPrimary,
      paddingBottom: spacing.md,
      paddingHorizontal: spacing.lg,
    },
    panelHeaderAccent: {
      height: 4,
      backgroundColor: colors.primary,
      marginBottom: spacing.lg,
    },
    panelHeaderRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.md,
    },
    panelBackBtn: {
      width: 40,
      height: 40,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      backgroundColor: colors.surface,
      alignItems: "center",
      justifyContent: "center",
    },
    panelBackBtnShadow: {
      position: "absolute",
      top: SW.y,
      left: SW.x,
      right: -SW.x,
      bottom: -SW.y,
      backgroundColor: colors.textPrimary,
      opacity: 0.2,
    },
    panelTitle: {
      fontFamily: typography.fontFamilyDisplay,
      fontSize: typography.titleSm,
      color: colors.textOnSurface,
      letterSpacing: 0.5,
    },
    panelContent: {
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.lg,
      paddingBottom: spacing.xxl,
      gap: spacing.xl,
    },

    themeGrid: {
      flexDirection: "row",
      gap: spacing.md,
      padding: spacing.lg,
    },
    themeOption: {
      flex: 1,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      padding: spacing.lg,
      alignItems: "center",
      gap: spacing.md,
      backgroundColor: colors.surface,
    },
    themeOptionActive: {
      backgroundColor: colors.primary,
    },
    themeOptionIconBox: {
      width: 48,
      height: 48,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.container,
    },
    themeOptionIconBoxActive: {
      backgroundColor: colors.surface,
    },
    themeOptionLabel: {
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      fontWeight: typography.weightMedium,
      color: colors.textPrimary,
    },
    themeOptionLabelActive: {
      color: colors.textOnPrimary,
    },
    themeCheckBadge: {
      position: "absolute",
      top: -8,
      right: -8,
      width: 24,
      height: 24,
      backgroundColor: colors.accent,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      alignItems: "center",
      justifyContent: "center",
    },
    themeCheckText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption - 1,
      fontWeight: typography.weightBold,
      color: colors.textOnSurface,
    },

    notifItem: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      padding: spacing.lg,
      borderBottomWidth: 1,
      borderStyle: "dashed",
      borderBottomColor: colors.textPrimary,
    },
    notifItemLast: {
      borderBottomWidth: 0,
    },
    notifItemLeft: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.md,
      flex: 1,
    },
    notifIconBox: {
      width: 40,
      height: 40,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      alignItems: "center",
      justifyContent: "center",
    },
    notifIconBoxAccent: {
      backgroundColor: colors.accent + "30",
    },
    notifIconBoxSecondary: {
      backgroundColor: colors.secondary + "30",
    },
    notifIconBoxPrimary: {
      backgroundColor: colors.primary + "30",
    },
    notifLabel: {
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      fontWeight: typography.weightMedium,
      color: colors.textPrimary,
    },
    notifSubtitle: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      color: colors.textSecondary,
      marginTop: 2,
    },

    infoPaperCard: {
      backgroundColor: colors.container,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      padding: spacing.lg,
      transform: [{ rotate: "-1deg" }],
    },
    infoText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      color: colors.textSecondary,
      textAlign: "center",
      lineHeight: typography.caption * 1.6,
    },
  });
}

export type SettingsStyles = ReturnType<typeof useSettingsStyles>;