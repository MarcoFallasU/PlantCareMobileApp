import { ColorSchemeName, useColorScheme } from "react-native";

type ThemeMode = "light" | "dark";

interface ThemeColors {
  background: string;
  surface: string;
  primary: string;
  secondary: string;
  accent: string;
  error: string;
  textPrimary: string;
  textSecondary: string;
  textOnPrimary: string;
  textOnSurface: string;
  textHeader: string;
  container: string;
  primaryDisabled: string;
  primaryPressed: string;
  errorDisabled: string;
  errorPressed: string;
}

interface ThemeTypography {
  fontFamily: string;
  fontFamilyDisplay: string;
  titleLg: number;
  titleMd: number;
  titleSm: number;
  bodyLg: number;
  bodyMd: number;
  caption: number;
  weightRegular: "400" | "normal";
  weightMedium: "500";
  weightBold: "700" | "bold";
}

interface ThemeSpacing {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  xxl: number;
}

interface ThemeRadius {
  sm: number;
  md: number;
  lg: number;
  xl: number;
  full: number;
}

export interface AppTheme {
  mode: ThemeMode;
  colors: ThemeColors;
  typography: ThemeTypography;
  spacing: ThemeSpacing;
  radius: ThemeRadius;
}

const palette = {
  DARK_AMETHYST:     "#1F0034",
  INDIGO:            "#49007A",
  NEON_VIOLET:       "#BF5AF5",
  GOLD:              "#FFD500",
  SCHOOL_BUS_YELLOW: "#FDC500",
  WHITE:             "#FFFFFF",
  INK_BLACK:         "#03071E",
  SURFACE_DARK:      "#2A0045",
  CONTAINER_DARK:    "#3A0060",
  TEXT_MUTED_DARK:   "#C4A8D8",
  TEXT_MUTED_LIGHT:  "#6B4F82",
  ERROR:             "#E5484D",
} as const;

const lightColors: ThemeColors = {
  background:      palette.WHITE,
  surface:         palette.WHITE,
  container:       "#F3ECF9",
  primary:         palette.GOLD,
  secondary:       palette.INDIGO,
  accent:          palette.NEON_VIOLET,
  error:           palette.ERROR,
  textPrimary:     palette.INK_BLACK,
  textSecondary:   palette.TEXT_MUTED_LIGHT,
  textOnPrimary:   palette.INK_BLACK,
  textOnSurface:   palette.INK_BLACK,
  textHeader:      palette.WHITE,
  primaryDisabled: "#F0D980",
  primaryPressed:  palette.SCHOOL_BUS_YELLOW,
  errorDisabled:   "#F5A3A7",
  errorPressed:    "#C9373C",
};

const darkColors: ThemeColors = {
  background:      palette.DARK_AMETHYST,
  surface:         palette.SURFACE_DARK,
  container:       palette.CONTAINER_DARK,
  primary:         palette.GOLD,
  secondary:       palette.INDIGO,
  accent:          palette.NEON_VIOLET,
  error:           palette.ERROR,
  textPrimary:     palette.WHITE,
  textSecondary:   palette.TEXT_MUTED_DARK,
  textOnPrimary:   palette.INK_BLACK,
  textOnSurface:   palette.WHITE,
  textHeader:      palette.WHITE,
  primaryDisabled: "#7A6300",
  primaryPressed:  palette.SCHOOL_BUS_YELLOW,
  errorDisabled:   "#7F1D1D",
  errorPressed:    "#B91C1C",
};

const sharedTypography: ThemeTypography = {
  fontFamily:        "System",
  fontFamilyDisplay: "DeathSubway-Regular",
  titleLg:           28,
  titleMd:           22,
  titleSm:           18,
  bodyLg:            16,
  bodyMd:            14,
  caption:           12,
  weightRegular:     "400",
  weightMedium:      "500",
  weightBold:        "700",
};

const sharedSpacing: ThemeSpacing = {
  xs:  4,
  sm:  8,
  md:  12,
  lg:  16,
  xl:  24,
  xxl: 32,
};

const sharedRadius: ThemeRadius = {
  sm:   4,
  md:   8,
  lg:   16,
  xl:   24,
  full: 9999,
};

const themes: Record<ThemeMode, AppTheme> = {
  light: {
    mode:       "light",
    colors:     lightColors,
    typography: sharedTypography,
    spacing:    sharedSpacing,
    radius:     sharedRadius,
  },
  dark: {
    mode:       "dark",
    colors:     darkColors,
    typography: sharedTypography,
    spacing:    sharedSpacing,
    radius:     sharedRadius,
  },
};

export function getAppTheme(mode: ColorSchemeName): AppTheme {
  return mode === "light" ? themes.dark : themes.light;
}

export function useAppTheme(): AppTheme {
  const mode = useColorScheme();
  return getAppTheme(mode);
}