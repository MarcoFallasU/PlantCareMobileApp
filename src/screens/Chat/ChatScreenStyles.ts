import { StyleSheet } from "react-native";
import { AppTheme } from "@/theme/designSystem";

const SW = { x: 4, y: 4 };

export function useChatStyles(theme: AppTheme) {
  const { colors, typography, spacing } = theme;

  return StyleSheet.create({
    root: {
      flex: 1,
      backgroundColor: colors.background,
    },

    joinOverlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.65)",
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: spacing.xl,
    },
    joinCardWrapper: {
      width: "100%",
      marginBottom: SW.y,
    },
    joinCardShadow: {
      position: "absolute",
      top: SW.y,
      left: SW.x,
      right: -SW.x,
      bottom: -SW.y,
      backgroundColor: colors.textPrimary,
      opacity: 0.25,
    },
    joinCard: {
      backgroundColor: colors.surface,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      padding: spacing.xl,
      gap: spacing.md,
      transform: [{ rotate: "-0.5deg" }],
    },
    joinTitle: {
      fontFamily: typography.fontFamilyDisplay,
      fontSize: typography.titleSm,
      color: colors.textPrimary,
      letterSpacing: 0.5,
    },
    joinSubtitle: {
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      color: colors.textSecondary,
      lineHeight: typography.bodyMd * 1.5,
    },
    joinInput: {
      borderWidth: 2,
      borderColor: colors.textPrimary,
      backgroundColor: colors.container,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm + 2,
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      color: colors.textPrimary,
      marginTop: spacing.xs,
    },
    joinInputError: {
      borderColor: colors.error,
    },
    joinError: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      color: colors.error,
    },
    joinBtnWrapper: {
      marginTop: spacing.xs,
      marginBottom: SW.y,
    },
    joinBtnShadow: {
      position: "absolute",
      top: SW.y,
      left: SW.x,
      right: -SW.x,
      bottom: -SW.y,
      backgroundColor: colors.textPrimary,
      opacity: 0.2,
    },
    joinBtn: {
      backgroundColor: colors.primary,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      paddingVertical: spacing.md,
      alignItems: "center",
    },
    joinBtnDisabled: {
      backgroundColor: colors.primaryDisabled,
    },
    joinBtnText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyLg,
      fontWeight: typography.weightBold,
      color: colors.textOnPrimary,
    },

    header: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: spacing.lg,
      paddingBottom: spacing.md,
      borderBottomWidth: 2,
      borderBottomColor: colors.textPrimary,
      backgroundColor: colors.secondary,
      gap: spacing.md,
    },
    headerAccentBar: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: 4,
      backgroundColor: colors.primary,
    },
    headerAvatar: {
      width: 40,
      height: 40,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      backgroundColor: colors.accent,
      alignItems: "center",
      justifyContent: "center",
    },
    headerAvatarText: {
      fontFamily: typography.fontFamilyDisplay,
      fontSize: typography.titleSm,
      color: colors.textOnSurface,
    },
    headerInfo: {
      flex: 1,
    },
    headerTitle: {
      fontFamily: typography.fontFamilyDisplay,
      fontSize: typography.bodyLg,
      color: colors.textOnSurface,
      letterSpacing: 0.5,
    },
    headerSubtitle: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      color: colors.textSecondary,
      marginTop: 1,
    },
    leaveBtn: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      backgroundColor: colors.surface,
    },
    leaveBtnText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightBold,
      color: colors.textPrimary,
    },

    messagesList: {
      flex: 1,
    },
    messagesContent: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.lg,
      gap: spacing.sm,
    },
    dayLabel: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      color: colors.textSecondary,
      textAlign: "center",
      marginBottom: spacing.sm,
    },

    messageRow: {
      flexDirection: "row",
    },
    incomingRow: {
      justifyContent: "flex-start",
    },
    outgoingRow: {
      justifyContent: "flex-end",
    },

    bubbleWrapper: {
      maxWidth: "75%",
      marginBottom: SW.y / 2,
    },
    bubbleShadow: {
      position: "absolute",
      top: SW.y / 2,
      left: SW.x / 2,
      right: -SW.x / 2,
      bottom: -SW.y / 2,
      backgroundColor: colors.textPrimary,
      opacity: 0.15,
    },
    bubble: {
      borderWidth: 2,
      borderColor: colors.textPrimary,
      padding: spacing.sm,
      gap: spacing.xs,
    },
    incomingBubble: {
      backgroundColor: colors.surface,
    },
    outgoingBubble: {
      backgroundColor: colors.primary,
    },
    senderName: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption - 1,
      fontWeight: typography.weightBold,
      color: colors.accent,
    },
    messageText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      color: colors.textPrimary,
      lineHeight: typography.bodyMd * 1.4,
    },
    messageTextOutgoing: {
      color: colors.textOnPrimary,
    },
    messageTime: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption - 2,
      color: colors.textSecondary,
      alignSelf: "flex-end",
    },
    messageTimeOutgoing: {
      color: colors.textOnPrimary,
      opacity: 0.7,
    },

    composerWrapper: {
      borderTopWidth: 2,
      borderTopColor: colors.textPrimary,
      backgroundColor: colors.surface,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
    },
    composerRow: {
      flexDirection: "row",
      alignItems: "flex-end",
      borderWidth: 2,
      borderColor: colors.textPrimary,
      backgroundColor: colors.background,
      gap: 0,
    },
    composerInput: {
      flex: 1,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      color: colors.textPrimary,
      maxHeight: 100,
    },
    sendBtn: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm + 2,
      backgroundColor: colors.primary,
      borderLeftWidth: 2,
      borderLeftColor: colors.textPrimary,
      alignItems: "center",
      justifyContent: "center",
    },
    sendBtnDisabled: {
      backgroundColor: colors.primaryDisabled,
    },
    sendBtnText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightBold,
      color: colors.textOnPrimary,
    },

    connectionBanner: {
      paddingVertical: spacing.xs,
      paddingHorizontal: spacing.lg,
      backgroundColor: colors.accent,
      alignItems: "center",
    },
    connectionBannerText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightBold,
      color: colors.textOnSurface,
    },
  });
}

export type ChatStyles = ReturnType<typeof useChatStyles>;