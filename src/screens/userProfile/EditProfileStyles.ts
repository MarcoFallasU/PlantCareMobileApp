import { useAppTheme } from "@/theme/designSystem";
import { StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function useEditProfileStyles() {
  const { colors, typography, spacing, radius, mode } = useAppTheme();
  const insets = useSafeAreaInsets();
  const isDark = mode === "dark";

  return StyleSheet.create({

    // ── Raíz y fondo ───────────────────────────────────────────────────────
    root: {
      flex: 1,
      backgroundColor: colors.background,
    },

    // ── Header de la pantalla ───────────────────────────────────────────────
    header: {
      paddingTop: insets.top + spacing.md,
      paddingHorizontal: spacing.lg,
      paddingBottom: spacing.lg,
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.md,
    },
    backButton: {
      width: 40,
      height: 40,
      borderRadius: radius.full,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: isDark
        ? colors.primary + "20"
        : colors.primary + "12",
      borderWidth: 1,
      borderColor: colors.primary + "30",
    },
    backButtonText: {
      fontSize: 18,
    },
    headerTitle: {
      fontFamily: typography.fontFamily,
      fontSize: typography.titleSm,
      fontWeight: typography.weightBold,
      color: "#FFFFFF",
      letterSpacing: -0.4,
    },

    // ── Scroll content ──────────────────────────────────────────────────────
    scrollContent: {
      paddingHorizontal: spacing.lg,
      paddingBottom: insets.bottom + spacing.xxl,
      gap: spacing.lg,
    },

    // ── Avatar selector ─────────────────────────────────────────────────────
    avatarSection: {
      alignItems: "center",
      paddingVertical: spacing.md,
    },
    avatarWrapper: {
      position: "relative",
    },
    avatar: {
      width: 100,
      height: 100,
      borderRadius: radius.full,
      borderWidth: 3,
      borderColor: colors.primary,
    },
    avatarEditBadge: {
      position: "absolute",
      bottom: 2,
      right: 2,
      width: 30,
      height: 30,
      borderRadius: radius.full,
      backgroundColor: colors.primary,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 2,
      borderColor: colors.background,
    },
    avatarEditBadgeText: {
      fontSize: 14,
    },

    // ── Sección con título ──────────────────────────────────────────────────
    section: {
      gap: spacing.sm,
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

    // ── Campo de input ──────────────────────────────────────────────────────
    inputWrapper: {
      gap: spacing.xs,
    },
    inputLabel: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightMedium,
      color: colors.textSecondary,
      letterSpacing: 0.2,
    },
    inputContainer: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: isDark ? colors.surface : "#FFFFFF",
      borderRadius: radius.lg,
      borderWidth: 1.5,
      borderColor: isDark ? colors.primary + "30" : colors.primary + "20",
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.md,
      gap: spacing.sm,
    },
    // Estado focused — se aplica dinámicamente en el componente
    inputContainerFocused: {
      borderColor: colors.primary,
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 4,
    },
    // Estado error
    inputContainerError: {
      borderColor: colors.error,
      shadowColor: colors.error,
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.2,
      shadowRadius: 6,
      elevation: 2,
    },
    inputIcon: {
      fontSize: 16,
    },
    input: {
      flex: 1,
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      fontWeight: typography.weightRegular,
      color: colors.textPrimary,
      padding: 0, // elimina padding nativo de Android
    },
    inputMultiline: {
      height: 80,
      textAlignVertical: "top",
    },
    // Mensaje de error bajo el input
    errorText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightMedium,
      color: colors.error,
      letterSpacing: 0.1,
    },

    // ── Botón guardar ───────────────────────────────────────────────────────
    saveButton: {
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: spacing.lg,
      borderRadius: radius.xl,
      backgroundColor: colors.primary,
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.5,
      shadowRadius: 14,
      elevation: 10,
      marginTop: spacing.sm,
    },
    saveButtonDisabled: {
      backgroundColor: colors.primaryDisabled,
      shadowOpacity: 0,
      elevation: 0,
    },
    saveButtonText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyLg,
      fontWeight: typography.weightBold,
      color: colors.textOnPrimary,
      letterSpacing: 0.3,
    },

    // ── Toast / Notificación de resultado ───────────────────────────────────
    toast: {
      position: "absolute",
      top: insets.top + spacing.sm,
      left: spacing.lg,
      right: spacing.lg,
      borderRadius: radius.xl,
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.lg,
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.sm,
      zIndex: 999,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.25,
      shadowRadius: 12,
      elevation: 12,
    },
    toastSuccess: {
      backgroundColor: isDark ? "#14532D" : "#DCFCE7",
      borderWidth: 1,
      borderColor: isDark ? "#16A34A" : "#86EFAC",
    },
    toastError: {
      backgroundColor: isDark ? "#4C0519" : "#FFE4E6",
      borderWidth: 1,
      borderColor: isDark ? colors.error : "#FDA4AF",
    },
    toastIcon: {
      fontSize: 18,
    },
    toastText: {
      flex: 1,
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      fontWeight: typography.weightMedium,
      color: colors.textPrimary,
    },
    toastClose: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightBold,
      color: colors.textSecondary,
      paddingHorizontal: spacing.xs,
    },
  });
}