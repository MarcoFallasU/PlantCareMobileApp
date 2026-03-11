import { useAppTheme } from "@/theme/designSystem";
import { StyleSheet } from "react-native";

export function usePlantListStyles() {
  const { colors, typography, spacing, radius } = useAppTheme();

  return StyleSheet.create({
    scroll: {
      flex: 1,
      backgroundColor: colors.background,
      padding: spacing.lg,
    },
    content: {
      padding: spacing.lg,
      gap: spacing.md,
    },

    header: {
      marginBottom: spacing.sm,
      gap: spacing.xs,
    },
    headerTitle: {
      fontFamily: typography.fontFamily,
      fontSize:   typography.titleLg,
      fontWeight: typography.weightBold,
      color:      colors.textPrimary,
    },
    headerSubtitle: {
      fontFamily: typography.fontFamily,
      fontSize:   typography.bodyMd,
      fontWeight: typography.weightRegular,
      color:      colors.textSecondary,
    },

    card: {
      backgroundColor:  colors.container,
      borderRadius:     radius.lg,
      flexDirection:    "row",
      overflow:         "hidden",
      shadowColor:      colors.textPrimary,
      shadowOffset:     { width: 0, height: 2 },
      shadowOpacity:    0.08,
      shadowRadius:     4,
      elevation:        2,
    },
    plantImage: {
      width:  100,
      height: "100%",
    },
    cardBody: {
      flex:    1,
      padding: spacing.md,
      gap:     spacing.xs,
    },

    cardTop: {
      flexDirection:  "row",
      justifyContent: "space-between",
      alignItems:     "flex-start",
      gap:            spacing.xs,
    },
    plantName: {
      fontFamily: typography.fontFamily,
      fontSize:   typography.titleSm,
      fontWeight: typography.weightBold,
      color:      colors.textPrimary,
      flexShrink: 1,
    },
    plantSpecies: {
      fontFamily:  typography.fontFamily,
      fontSize:    typography.caption,
      fontWeight:  typography.weightRegular,
      color:       colors.textSecondary,
      fontStyle:   "italic",
    },

    healthBadge: {
      paddingHorizontal: spacing.sm,
      paddingVertical:   2,
      borderRadius:      radius.full,
    },
    health_great: {
      backgroundColor: colors.secondary,
    },
    health_okay: {
      backgroundColor: colors.primary,
    },
    "health_needs-attention": {
      backgroundColor: colors.error,
    },
    healthText: {
      fontFamily: typography.fontFamily,
      fontSize:   typography.caption,
      fontWeight: typography.weightMedium,
      color:      colors.textOnPrimary,
    },

    cardMeta: {
      flexDirection:  "row",
      alignItems:     "center",
      marginTop:      spacing.xs,
      gap:            spacing.sm,
    },
    metaItem: {
      gap: 2,
    },
    metaLabel: {
      fontFamily: typography.fontFamily,
      fontSize:   typography.caption,
      fontWeight: typography.weightRegular,
      color:      colors.textSecondary,
    },
    metaValue: {
      fontFamily: typography.fontFamily,
      fontSize:   typography.caption,
      fontWeight: typography.weightMedium,
      color:      colors.textPrimary,
    },
    metaDivider: {
      width:           1,
      height:          24,
      backgroundColor: colors.textSecondary,
      opacity:         0.3,
    },
  });
}