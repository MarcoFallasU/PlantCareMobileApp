import { useAppTheme } from "@/theme/designSystem";
import { StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function useProfilesStyles() {
  const { colors, typography, spacing, radius, mode } = useAppTheme();
  const insets = useSafeAreaInsets();
  const isDark = mode === "dark";

  return StyleSheet.create({

    root: {
      flex: 1,
      backgroundColor: colors.background,
    },

    // ── Degradado de fondo ──────────────────────────────────────────────────
    // LinearGradient se renderiza en la screen, estos valores son de referencia.
    // El gradiente va del primary (top) al background (bottom).
    gradientColors: {
      // No es un StyleSheet real; se usa como referencia en el componente.
      // En la screen: [colors.primary, colors.background]
    } as never,

    content: {
      paddingHorizontal: spacing.lg,
      paddingBottom: spacing.xxl + 80, // espacio para la navbar inferior
      gap: spacing.md,
    },

    // ── Header animado ──────────────────────────────────────────────────────
    headerAnimated: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 20,
      overflow: "hidden",
    },
    headerBlur: {
      ...StyleSheet.absoluteFillObject,
      // Sin backgroundColor para que el blur respete el degradado detrás
    },

    headerCompactTitle: {
      position: "absolute",
      left: 0,
      right: 0,
      top: insets.top + 14,
      alignItems: "center",
    },

    headerAvatarWrapper: {
      position: "absolute",
      left: spacing.lg,
    },
    headerAvatar: {
      borderRadius: radius.full,
      borderWidth: 3,
      borderColor: colors.surface + "CC",
    },
    // Badge de racha sobre el avatar
    avatarRachaBadge: {
      position: "absolute",
      bottom: -4,
      right: -4,
      backgroundColor: colors.primary,
      borderRadius: radius.full,
      minWidth: 22,
      height: 22,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 2,
      borderColor: colors.surface,
      paddingHorizontal: spacing.xs,
    },
    avatarRachaBadgeText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption - 1,
      fontWeight: typography.weightBold,
      color: colors.textOnPrimary,
    },

    headerExpandedInfo: {
      position: "absolute",
      top: insets.top + 40,
      gap: spacing.xs,
    },

    // ── Tab bar interna (Perfil / Actividad) ────────────────────────────────
    tabBarAnimated: {
      position: "absolute",
      left: 0,
      right: 0,
      zIndex: 10,
      overflow: "hidden",
    },
    tabBarBlur: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: isDark
        ? colors.background + "90"
        : colors.background + "A0",
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: colors.primary + "40",
    },
    tabBarInner: {
      flex: 1,
      flexDirection: "row",
      gap: spacing.sm,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.sm,
    },
    tabButton: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: radius.full,
      paddingVertical: spacing.xs + 2,
    },
    tabButtonActive: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: radius.full,
      paddingVertical: spacing.xs + 2,
      backgroundColor: colors.primary,
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.5,
      shadowRadius: 8,
      elevation: 6,
    },
    tabLabel: {
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      fontWeight: typography.weightMedium,
      color: colors.textSecondary,
    },
    tabLabelActive: {
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      fontWeight: typography.weightBold,
      color: colors.textOnPrimary,
    },

    // ── Tipografía del header ───────────────────────────────────────────────
    name: {
      fontFamily: typography.fontFamily,
      fontSize: typography.titleMd,
      fontWeight: typography.weightBold,
      color: "#FFFFFF",
      letterSpacing: -0.6,
      textShadowColor: "rgba(0,0,0,0.3)",
      textShadowOffset: { width: 0, height: 1 },
      textShadowRadius: 4,
    },
    nickname: {
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      fontWeight: typography.weightRegular,
      color: "#FFFFFF",
      opacity: 0.75,
      letterSpacing: 0.1,
    },

    // ── Stats ───────────────────────────────────────────────────────────────
    statsRow: {
      flexDirection: "row",
      gap: spacing.sm,
    },
    statCard: {
      flex: 1,
      alignItems: "center",
      paddingVertical: spacing.lg,
      backgroundColor: isDark ? colors.container : colors.surface,
      borderRadius: radius.xl,
      borderWidth: 1,
      borderColor: isDark ? colors.primary + "25" : colors.primary + "18",
    },
    touchableStatCard: {
      flex: 1,
      alignItems: "center",
      paddingVertical: spacing.lg,
      borderRadius: radius.xl,
      backgroundColor: colors.primary,
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.45,
      shadowRadius: 12,
      elevation: 8,
    },
    statNumber: {
      fontFamily: typography.fontFamily,
      fontSize: typography.titleSm,
      fontWeight: typography.weightBold,
      color: colors.textPrimary,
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
      marginTop: spacing.xs,
      letterSpacing: 0.3,
    },
    touchableStatLabel: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightMedium,
      color: colors.textOnPrimary + "CC",
      marginTop: spacing.xs,
      letterSpacing: 0.3,
    },

    // ── Botón editar perfil ─────────────────────────────────────────────────
    editProfileButton: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: spacing.sm,
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.lg,
      borderRadius: radius.xl,
      borderWidth: 1.5,
      borderColor: colors.primary,
      backgroundColor: isDark
        ? colors.primary + "18"
        : colors.primary + "10",
    },
    editProfileButtonText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      fontWeight: typography.weightBold,
      color: colors.primary,
      letterSpacing: 0.2,
    },

    // ── Badges ──────────────────────────────────────────────────────────────
    badgesRow: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: spacing.sm,
    },
    badge: {
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      borderRadius: radius.full,
    },
    badgeFilled: {
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      borderRadius: radius.full,
      backgroundColor: colors.primary,
    },
    badgeSecondary: {
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      borderRadius: radius.full,
      backgroundColor: colors.secondary,
    },
    badgeOutline: {
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      borderRadius: radius.full,
      backgroundColor: "transparent",
      borderWidth: 1.5,
      borderColor: colors.primary,
    },
    badgeText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightBold,
      color: colors.textOnPrimary,
      letterSpacing: 0.2,
    },
    badgeTextOnSecondary: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightBold,
      color: isDark ? colors.textOnPrimary : "#FFFFFF",
      letterSpacing: 0.2,
    },
    badgeTextOutline: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightBold,
      color: colors.primary,
      letterSpacing: 0.2,
    },

    // ── Cards generales ─────────────────────────────────────────────────────
    card: {
      backgroundColor: isDark ? colors.surface : "#FFFFFF",
      borderRadius: radius.xl,
      padding: spacing.lg,
      gap: spacing.sm,
      borderWidth: 1,
      borderColor: isDark ? colors.primary + "22" : colors.primary + "14",
      shadowColor: isDark ? colors.primary : "#000000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: isDark ? 0.2 : 0.06,
      shadowRadius: 8,
      elevation: 3,
    },
    cardTitle: {
      fontFamily: typography.fontFamily,
      fontSize: typography.titleSm,
      fontWeight: typography.weightBold,
      color: colors.textPrimary,
      letterSpacing: -0.4,
    },
    cardText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      fontWeight: typography.weightRegular,
      color: colors.textSecondary,
      lineHeight: typography.bodyMd * 1.65,
    },

    // ── Info rows ───────────────────────────────────────────────────────────
    infoRow: {
      backgroundColor: isDark ? colors.surface : "#FFFFFF",
      borderRadius: radius.xl,
      padding: spacing.lg,
      gap: spacing.sm,
      borderWidth: 1,
      borderColor: isDark ? colors.primary + "22" : colors.primary + "14",
      shadowColor: isDark ? colors.primary : "#000000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: isDark ? 0.2 : 0.06,
      shadowRadius: 8,
      elevation: 3,
      flexDirection: "row",
      alignItems: "center",
    },
    infoRowAccentLeft: {
      borderLeftWidth: 4,
      borderLeftColor: colors.secondary,
    },
    infoRowAccentSpecial: {
      borderLeftWidth: 4,
      borderLeftColor: colors.textSpecial ?? colors.primary,
    },
    infoRowIconWrap: {
      width: 40,
      height: 40,
      borderRadius: radius.full,
      alignItems: "center",
      justifyContent: "center",
    },
    infoRowIconWrapSecondary: {
      width: 40,
      height: 40,
      borderRadius: radius.full,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.secondary + "25",
    },
    infoRowIconWrapSpecial: {
      width: 40,
      height: 40,
      borderRadius: radius.full,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: (colors.textSpecial ?? colors.primary) + "25",
    },
    infoRowText: {
      gap: spacing.xs,
    },
    infoRowEmoji: {
      fontSize: 20,
    },

    // ── Tags ────────────────────────────────────────────────────────────────
    tagsWrap: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: spacing.sm,
      marginTop: spacing.xs,
    },
    tag: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs + 2,
      backgroundColor: colors.primary,
      borderRadius: radius.full,
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.35,
      shadowRadius: 6,
      elevation: 4,
    },
    tagText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightBold,
      color: colors.textOnPrimary,
      letterSpacing: 0.3,
    },

    // ── Activity feed ───────────────────────────────────────────────────────
    activityItem: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.md,
      backgroundColor: isDark ? colors.surface : "#FFFFFF",
      borderRadius: radius.xl,
      marginBottom: spacing.sm,
      padding: spacing.md,
      borderWidth: 1,
      borderColor: isDark ? colors.primary + "22" : colors.primary + "14",
    },
    activityThumb: {
      width: 48,
      height: 48,
      borderRadius: radius.md,
    },
    activityIconWrap: {
      width: 48,
      height: 48,
      borderRadius: radius.md,
      alignItems: "center",
      justifyContent: "center",
    },
    activityIconWrapWatering: {
      width: 48,
      height: 48,
      borderRadius: radius.md,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.primary + "25",
    },
    activityIconWrapPlant: {
      width: 48,
      height: 48,
      borderRadius: radius.md,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.secondary + "25",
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
      color: colors.textPrimary,
    },
    activitySubtitle: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      color: colors.textSecondary,
      marginTop: spacing.xs,
    },
    activityDotWatering: {
      width: 10,
      height: 10,
      borderRadius: radius.full,
      backgroundColor: colors.textSpecial ?? colors.primary,
    },
    activityDotPlant: {
      width: 10,
      height: 10,
      borderRadius: radius.full,
      backgroundColor: colors.secondary,
    },
    activityDotPhoto: {
      width: 10,
      height: 10,
      borderRadius: radius.full,
      backgroundColor: colors.primary,
    },
  });
}