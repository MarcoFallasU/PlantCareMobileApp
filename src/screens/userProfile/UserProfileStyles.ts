import { useAppTheme } from "@/theme/designSystem";
import { StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function useProfilesStyles() {
  const { colors, typography, spacing, radius } = useAppTheme();
  const insets = useSafeAreaInsets();
  return StyleSheet.create({
    scroll: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      paddingHorizontal: spacing.lg,
      paddingBottom: spacing.xl,
      gap: spacing.md,
    },
    headerInner: {
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.md,
      paddingHorizontal: spacing.lg,
      paddingTop: insets.top + spacing.sm,
      paddingBottom: spacing.sm,
    },

    header: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 10,
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.md,
      padding: spacing.lg,
      backgroundColor: colors.background + "CC",
      borderBottomWidth: 1,
      borderBottomColor: colors.textOnPrimary + "20",
    },
    avatar: {
      width: 80,
      height: 80,
      borderRadius: radius.full,
      borderWidth: 2,
      borderColor: colors.primary,
    },
    headerText: {
      flex: 1,
      gap: spacing.xs,
    },

    name: {
      fontFamily: typography.fontFamily,
      fontSize: typography.titleMd,
      fontWeight: typography.weightBold,
      color: colors.textPrimary,
    },
    nickname: {
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      fontWeight: typography.weightRegular,
      color: colors.textSecondary,
    },

    badgesRow: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: spacing.xs,
      marginTop: spacing.xs,
    },
    badge: {
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      borderRadius: radius.full,
    },
    badgeGreen: {
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      borderRadius: radius.full,
      backgroundColor: colors.secondary,
    },
    badgeOrange: {
      backgroundColor: colors.primary,
    },
    badgePlum: {
      backgroundColor: colors.container,
      borderWidth: 1,
      borderColor: colors.primary,
    },
    badgeText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightMedium,
      color: colors.textOnPrimary,
    },

    statsRow: {
      flexDirection: "row",
      gap: spacing.md,
    },
    statCard: {
      flex: 1,
      alignItems: "center",
      paddingVertical: spacing.md,
      backgroundColor: colors.container + "99",
      borderRadius: radius.lg,
    },
    touchableStatCard: {
      flex: 1,
      alignItems: "center",
      paddingVertical: spacing.md,
      borderRadius: radius.lg,
      borderWidth: 1,
      borderColor: colors.textOnPrimary + "30",
      borderTopColor: colors.textOnPrimary + "70",
      overflow: "hidden",
      backgroundColor: colors.primary + "99",
    },
    statNumber: {
      fontFamily: typography.fontFamily,
      fontSize: typography.titleSm,
      fontWeight: typography.weightBold,
      color: colors.textPrimary,
    },
    statLabel: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightRegular,
      color: colors.textSecondary,
      marginTop: spacing.xs,

    },
    touchableStatLabel: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightRegular,
      color: colors.secondary,
      marginTop: spacing.xs,
      textDecorationLine: "underline",

    },

    card: {
      backgroundColor: colors.container + "99",
      borderRadius: radius.lg,
      padding: spacing.lg,
      gap: spacing.xs,
    },
    cardTitle: {
      fontFamily: typography.fontFamily,
      fontSize: typography.titleSm,
      fontWeight: typography.weightBold,
      color: colors.textPrimary,
    },
    cardText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      fontWeight: typography.weightRegular,
      color: colors.textSecondary,
      lineHeight: typography.bodyMd * 1.5,
    },

    tagsWrap: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: spacing.sm,
      marginTop: spacing.xs,
    },
    tag: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
      backgroundColor: colors.secondary,
      borderRadius: radius.full,
    },
    tagText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightMedium,
      color: colors.textOnPrimary,
    },
  });
}