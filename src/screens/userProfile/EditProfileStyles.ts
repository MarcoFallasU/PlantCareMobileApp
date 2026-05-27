import { AppTheme } from "@/theme/designSystem";
import { useMemo } from "react";
import { StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export const SW = { x: 4, y: 4 };

export function useEditProfileStyles(theme: AppTheme) {
  const { colors, typography, spacing } = theme;
  const insets = useSafeAreaInsets();

  return useMemo(() => StyleSheet.create({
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

    header: {
      paddingTop: insets.top + spacing.md,
      paddingHorizontal: spacing.lg,
      paddingBottom: spacing.md,
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.md,
      backgroundColor: colors.secondary,
      borderBottomWidth: 2,
      borderBottomColor: colors.textPrimary,
    },
    headerAccentBar: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: 4,
      backgroundColor: colors.primary,
    },
    backButton: {
      width: 36,
      height: 36,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.surface,
    },
    headerTitle: {
      fontFamily: typography.fontFamily,
      fontSize: typography.titleSm,
      fontWeight: typography.weightBold,
      color: colors.textOnSurface,
      letterSpacing: -0.4,
    },

    scrollContent: {
      paddingHorizontal: spacing.lg,
      paddingBottom: insets.bottom + spacing.xxl,
      paddingTop: spacing.xl,
      gap: spacing.lg,
    },

    avatarSection: {
      alignItems: "center",
      marginBottom: spacing.sm,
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
      opacity: 0.25,
    },
    avatar: {
      width: 100,
      height: 100,
      borderWidth: 3,
      borderColor: colors.primary,
      backgroundColor: colors.container,
    },
    avatarEditBadge: {
      position: "absolute",
      bottom: -4,
      right: -4,
      width: 32,
      height: 32,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      backgroundColor: colors.primary,
      alignItems: "center",
      justifyContent: "center",
    },

    sectionWrapper: {
      marginBottom: SW.y,
    },
    sectionShadow: {
      position: "absolute",
      top: SW.y,
      left: SW.x,
      right: -SW.x,
      bottom: -SW.y,
      backgroundColor: colors.textPrimary,
      opacity: 0.15,
    },
    sectionCard: {
      backgroundColor: colors.surface,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      padding: spacing.lg,
      gap: spacing.md,
    },
    sectionTitle: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightBold,
      color: colors.primary,
      letterSpacing: 1.2,
      textTransform: "uppercase",
      marginBottom: spacing.xs,
    },
    sectionDivider: {
      borderTopWidth: 1,
      borderStyle: "dashed",
      borderColor: colors.textPrimary,
      opacity: 0.3,
      marginBottom: spacing.xs,
    },

    saveButton: {
      marginBottom: SW.y,
    },
    saveButtonShadow: {
      position: "absolute",
      top: SW.y,
      left: SW.x,
      right: -SW.x,
      bottom: -SW.y,
      backgroundColor: colors.textPrimary,
      opacity: 0.2,
    },
    saveButtonInner: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: spacing.sm,
      backgroundColor: colors.primary,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      paddingVertical: spacing.md + 2,
    },
    saveButtonInnerDisabled: {
      backgroundColor: colors.primaryDisabled,
    },
    saveButtonText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyLg,
      fontWeight: typography.weightBold,
      color: colors.textOnPrimary,
      letterSpacing: 0.3,
    },
  }), [theme, insets]); 
}

export type EditProfileStyles = ReturnType<typeof useEditProfileStyles>;