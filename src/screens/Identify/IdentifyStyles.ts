/**
 * identifyStyles.ts
 * Estilos para la pantalla de identificación de plantas
 * Todos los valores dinámicos (colores) vienen del AppTheme
 * Los valores estáticos (layout, sizing) están en StyleSheet.create
 */

import type { AppTheme } from "@/theme/designSystem";
import { StyleSheet } from "react-native";

// ─── Estilos estáticos (no dependen del tema) ─────────────────────────────────
export const staticStyles = StyleSheet.create({
  // ── Root ────────────────────────────────────────────────────────────────────
  root: {
    flex: 1,
  },

  // ── Header (tab — sin back button) ──────────────────────────────────────────
  tabHeader: {
    paddingHorizontal: 16,       // spacing.lg
    paddingBottom: 14,
    borderBottomWidth: 2,        // neo-brutalist: borde duro
    justifyContent: "flex-end",
  },
  // Mantenemos también el header con row por si otro componente lo reutiliza
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 14,
    gap: 12,
    borderBottomWidth: 2,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
  },
  headerTitle: {
    fontSize: 20,                // entre titleSm (18) y titleMd (22)
    fontWeight: "800",
    letterSpacing: 0.2,
  },
  headerSubtitle: {
    fontSize: 12,                // caption
    fontWeight: "500",           // weightMedium
    marginTop: 1,
  },

  // ── Scroll ──────────────────────────────────────────────────────────────────
  scrollContent: {
    padding: 16,                 // spacing.lg
  },

  // ── Sección general ─────────────────────────────────────────────────────────
  section: {
    gap: 20,
  },

  // ── Row helper ──────────────────────────────────────────────────────────────
  row: {
    flexDirection: "row",
  },
  rowSpacer: {
    width: 12,                   // spacing.md
  },

  // ── BrutalistCard ───────────────────────────────────────────────────────────
  card: {
    borderWidth: 2,              // neo-brutalist: borde duro
    overflow: "hidden",
    // Sin borderRadius — neo-brutalist
  },

  // ── BrutalistShadow ─────────────────────────────────────────────────────────
  shadow: {
    position: "absolute",
    top: 4,                      // spacing.xs
    left: 4,                     // spacing.xs
    right: -4,
    bottom: -4,
    zIndex: -1,
  },

  // ── Viewfinder ──────────────────────────────────────────────────────────────
  viewfinder: {
    aspectRatio: 4 / 3,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,                     // spacing.md
    padding: 24,                 // spacing.xl
  },
  viewfinderIconBox: {
    width: 80,
    height: 80,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,              // neo-brutalist
  },
  viewfinderTitle: {
    fontSize: 18,                // titleSm
    fontWeight: "800",
    letterSpacing: 0.2,
  },
  viewfinderSubtitle: {
    fontSize: 14,                // bodyMd
    fontWeight: "500",           // weightMedium
    textAlign: "center",
  },

  // ── Tips card ───────────────────────────────────────────────────────────────
  tipsCard: {
    padding: 16,                 // spacing.lg
    gap: 6,                      // spacing.sm - xs
    borderWidth: 2,              // neo-brutalist
  },
  tipsCardRotated: {
    transform: [{ rotate: "1.5deg" }],
  },
  tape: {
    width: 48,
    height: 14,
    alignSelf: "center",
    marginBottom: 8,             // spacing.sm
    opacity: 0.85,
    borderWidth: 1,
  },
  tipsTitle: {
    fontSize: 15,
    fontWeight: "800",
    marginBottom: 4,             // spacing.xs
  },
  tipItem: {
    fontSize: 13,
    fontWeight: "500",           // weightMedium
    lineHeight: 20,
  },

  // ── Botón neo-brutalist ─────────────────────────────────────────────────────
  button: {
    borderWidth: 2,              // neo-brutalist
    paddingVertical: 14,
    paddingHorizontal: 20,       // spacing.xl
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,                      // spacing.sm
    // Sin borderRadius
  },
  buttonShadow: {
    position: "absolute",
    top: 4,
    left: 4,
    right: -4,
    bottom: -4,
  },
  buttonLabel: {
    fontSize: 15,
    fontWeight: "800",
    letterSpacing: 0.3,
  },

  // ── StampBadge ──────────────────────────────────────────────────────────────
  stampBadge: {
    borderWidth: 2,
    paddingHorizontal: 10,
    paddingVertical: 4,
    transform: [{ rotate: "-1deg" }],
  },
  stampBadgeText: {
    fontSize: 11,                // caption + 1
    fontWeight: "800",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },

  // ── Preview imagen ──────────────────────────────────────────────────────────
  imagePreviewCard: {
    width: "100%",
    aspectRatio: 4 / 3,
    borderWidth: 2,              // neo-brutalist
    overflow: "hidden",
  },
  previewImage: {
    width: "100%",
    height: "100%",
  },
  closeButton: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 34,
    height: 34,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
  },
  progressHint: {
    textAlign: "center",
    fontSize: 12,                // caption
    fontWeight: "600",
    letterSpacing: 0.5,
    marginTop: -8,
  },

  // ── Resultado ───────────────────────────────────────────────────────────────
  resultImageWrapper: {
    aspectRatio: 16 / 9,
    position: "relative",
  },
  confidenceBadgeWrapper: {
    position: "absolute",
    top: 12,                     // spacing.md
    right: 12,                   // spacing.md
  },
  resultInfo: {
    padding: 16,                 // spacing.lg
    gap: 12,                     // spacing.md
    borderTopWidth: 2,
  },
  resultName: {
    fontSize: 24,                // entre titleMd y titleLg
    fontWeight: "900",
    letterSpacing: -0.3,
  },
  resultScientific: {
    fontSize: 14,                // bodyMd
    fontStyle: "italic",
    fontWeight: "600",
    marginTop: 2,
  },
  badgesRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,                      // spacing.sm
  },
  resultDescription: {
    fontSize: 13,
    lineHeight: 20,
    fontWeight: "500",           // weightMedium
  },
  divider: {
    marginVertical: 4,           // spacing.xs
    borderTopWidth: 2,
    borderStyle: "dashed",
  },
  careRow: {
    flexDirection: "row",
    gap: 8,                      // spacing.sm
    alignItems: "flex-start",
  },
  careLabel: {
    fontSize: 13,
    fontWeight: "800",
    width: 90,
    flexShrink: 0,
  },
  careValue: {
    fontSize: 13,
    fontWeight: "500",           // weightMedium
    flex: 1,
    lineHeight: 18,
  },
});

// ─── Estilos dinámicos (dependen del tema) ────────────────────────────────────
// Se generan con una función que recibe el tema y retorna un objeto de estilos.
// Usar directamente como `dynamic(theme).xxx` en los componentes.

export function dynamicStyles(theme: AppTheme) {
  const { colors, typography } = theme;

  return {
    // ── Root ──────────────────────────────────────────────────────────────────
    root: {
      backgroundColor: colors.background,
    },

    // ── Header ────────────────────────────────────────────────────────────────
    header: {
      backgroundColor: colors.secondary,
      borderBottomColor: colors.textPrimary,
    },
    backButton: {
      backgroundColor: colors.surface,
      borderColor: colors.textPrimary,
    },
    backButtonIcon: {
      color: colors.textPrimary,
    },
    headerTitle: {
      color: colors.textOnSurface,
      fontFamily: typography.fontFamily,
    },
    headerSubtitle: {
      color: colors.textOnSurface + "BB",
      fontFamily: typography.fontFamily,
    },

    // ── BrutalistCard ──────────────────────────────────────────────────────────
    card: {
      backgroundColor: colors.surface,
      borderColor: colors.textPrimary,
    },

    // ── BrutalistShadow ────────────────────────────────────────────────────────
    shadow: {
      backgroundColor: colors.textPrimary,
      opacity: 0.2,
    },

    // ── Viewfinder ────────────────────────────────────────────────────────────
    viewfinder: {
      backgroundColor: colors.container,
    },
    viewfinderIconBox: {
      backgroundColor: colors.secondary,
      borderColor: colors.textPrimary,
    },
    viewfinderTitle: {
      color: colors.textOnSurface,
      fontFamily: typography.fontFamily,
    },
    viewfinderSubtitle: {
      color: colors.textSecondary,
      fontFamily: typography.fontFamily,
    },

    // ── Tips card ─────────────────────────────────────────────────────────────
    tipsCard: {
      backgroundColor: colors.primary + "22",
      borderColor: colors.textPrimary,
    },
    tape: {
      backgroundColor: colors.primary,
      borderColor: colors.textPrimary,
    },
    tipsTitle: {
      color: colors.textPrimary,
      fontFamily: typography.fontFamily,
    },
    tipItem: {
      color: colors.textSecondary,
      fontFamily: typography.fontFamily,
    },

    // ── Botón — variantes ─────────────────────────────────────────────────────
    buttonBorderColor: {
      borderColor: colors.textPrimary,
    },
    buttonShadow: {
      backgroundColor: colors.textPrimary,
      opacity: 0.18,
    },
    buttonPrimary: {
      backgroundColor: colors.primary,
    },
    buttonSecondary: {
      backgroundColor: colors.secondary,
    },
    buttonAccent: {
      backgroundColor: colors.accent,
    },
    buttonDisabled: {
      backgroundColor: colors.primaryDisabled,
    },
    buttonLabelPrimary: {
      color: colors.textOnPrimary,
      fontFamily: typography.fontFamily,
    },
    buttonLabelOnDark: {
      color: colors.textOnSurface,
      fontFamily: typography.fontFamily,
    },
    buttonLabelDisabled: {
      color: colors.textOnSurface,
      fontFamily: typography.fontFamily,
    },

    // ── StampBadge ────────────────────────────────────────────────────────────
    stampBadge: {
      borderColor: colors.textPrimary,
    },
    stampBadgePrimary: {
      backgroundColor: colors.primary,
    },
    stampBadgePrimaryText: {
      color: colors.textOnPrimary,
      fontFamily: typography.fontFamily,
    },
    stampBadgeSecondary: {
      backgroundColor: colors.secondary,
    },
    stampBadgeSecondaryText: {
      color: colors.textOnSurface,
      fontFamily: typography.fontFamily,
    },
    stampBadgeAccent: {
      backgroundColor: colors.accent,
    },
    stampBadgeAccentText: {
      color: colors.textOnSurface,
      fontFamily: typography.fontFamily,
    },

    // ── Preview imagen ────────────────────────────────────────────────────────
    imagePreviewCard: {
      borderColor: colors.textPrimary,
    },
    closeButton: {
      backgroundColor: colors.surface,
      borderColor: colors.textPrimary,
    },
    closeButtonIcon: {
      color: colors.textPrimary,
    },
    progressHint: {
      color: colors.textSecondary,
      fontFamily: typography.fontFamily,
    },

    // ── Resultado ─────────────────────────────────────────────────────────────
    resultInfo: {
      borderTopColor: colors.textPrimary,
    },
    resultName: {
      color: colors.textOnSurface,
      fontFamily: typography.fontFamily,
    },
    resultScientific: {
      color: colors.accent,
      fontFamily: typography.fontFamily,
    },
    resultDescription: {
      color: colors.textSecondary,
      fontFamily: typography.fontFamily,
    },
    divider: {
      borderTopColor: colors.textPrimary + "44",
    },
    careLabel: {
      color: colors.textOnSurface,
      fontFamily: typography.fontFamily,
    },
    careValue: {
      color: colors.textSecondary,
      fontFamily: typography.fontFamily,
    },
  } as const;
}