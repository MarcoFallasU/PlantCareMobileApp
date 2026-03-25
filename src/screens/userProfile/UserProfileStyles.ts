import { useAppTheme } from "@/theme/designSystem";
import { StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function useProfilesStyles() {
  const { colors, typography, spacing, radius } = useAppTheme();
  const insets = useSafeAreaInsets();

  return StyleSheet.create({
    // ── Root ────────────────────────────────────────────────────────────────
    scroll: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      paddingHorizontal: spacing.lg,
      paddingBottom: spacing.xl,
      gap: spacing.md,
    },

    // ── Animated header ─────────────────────────────────────────────────────
    headerInner: {
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.md,
      paddingHorizontal: spacing.lg,
      paddingTop: insets.top + spacing.sm,
      paddingBottom: spacing.sm,
      // No background here — BlurView handles it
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
      backgroundColor: colors.background + "E0",
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: colors.textPrimary + "18",
    },

    // ── Avatar ───────────────────────────────────────────────────────────────
    // Bold primary-colored ring — the accent pops against the neutral surface
    avatar: {
      width: 80,
      height: 80,
      borderRadius: radius.full,
      borderWidth: 3,
      borderColor: colors.primary,
    },

    // ── Header text block ────────────────────────────────────────────────────
    headerText: {
      flex: 1,
      gap: spacing.xs,
    },
    name: {
      fontFamily: typography.fontFamily,
      fontSize: typography.titleMd,
      fontWeight: typography.weightBold,
      color: colors.textPrimary,       // sharp near-black/white — no color
      letterSpacing: -0.5,             // tight, editorial feel
    },
    nickname: {
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      fontWeight: typography.weightRegular,
      color: colors.textSecondary,     // neutral grey, not purple
    },

    // ── Badges ───────────────────────────────────────────────────────────────
    // Reference aesthetic: one dominant color badge, others are outlines/ghost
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
    // Filled primary — the accent badge (like yellow CTA in reference)
    badgeGreen: {
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      borderRadius: radius.full,
      backgroundColor: colors.secondary,  // turquoise/mint — positive indicator
    },
    // Solid primary — visibility/privacy status
    badgeOrange: {
      backgroundColor: colors.primary,    // full violet/lilac
    },
    // Ghost/outline — secondary info, no fill noise
    badgePlum: {
      backgroundColor: "transparent",
      borderWidth: 1.5,
      borderColor: colors.primary,
    },
    badgeText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightMedium,
      color: colors.textOnPrimary,
    },
    // Text on ghost badge uses primary color
    badgeTextOutline: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightMedium,
      color: colors.primary,
    },

    // ── Stats row ─────────────────────────────────────────────────────────────
    statsRow: {
      flexDirection: "row",
      gap: spacing.md,
    },
    // Neutral card — no color, just structure
    statCard: {
      flex: 1,
      alignItems: "center",
      paddingVertical: spacing.lg,
      backgroundColor: colors.container,
      borderRadius: radius.lg,
    },
    // Active/tappable card — primary fill, this is where the accent lives
    touchableStatCard: {
      flex: 1,
      alignItems: "center",
      paddingVertical: spacing.lg,
      borderRadius: radius.lg,
      backgroundColor: colors.primary,   // solid accent, no opacity noise
    },
    statNumber: {
      fontFamily: typography.fontFamily,
      fontSize: typography.titleSm,
      fontWeight: typography.weightBold,
      color: colors.textPrimary,
      letterSpacing: -0.3,
    },
    statNumberOnPrimary: {
      fontFamily: typography.fontFamily,
      fontSize: typography.titleSm,
      fontWeight: typography.weightBold,
      color: colors.textOnPrimary,       // white on violet card
      letterSpacing: -0.3,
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
      fontWeight: typography.weightMedium,
      color: colors.textOnPrimary + "CC", // slightly muted white on violet
      marginTop: spacing.xs,
    },

    // ── Info cards ────────────────────────────────────────────────────────────
    // Neutral container — no tint, clean separation via subtle border
    card: {
      backgroundColor: colors.surface,
      borderRadius: radius.lg,
      padding: spacing.lg,
      gap: spacing.xs,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.textPrimary + "12",
    },
    cardTitle: {
      fontFamily: typography.fontFamily,
      fontSize: typography.titleSm,
      fontWeight: typography.weightBold,
      color: colors.textPrimary,
      letterSpacing: -0.3,
    },
    cardText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      fontWeight: typography.weightRegular,
      color: colors.textSecondary,
      lineHeight: typography.bodyMd * 1.6,
    },

    // ── Tags ──────────────────────────────────────────────────────────────────
    tagsWrap: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: spacing.sm,
      marginTop: spacing.xs,
    },
    // Tags use primary as fill — same accent, consistent visual language
    tag: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
      backgroundColor: colors.primary,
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