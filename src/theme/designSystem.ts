import { ColorSchemeName, useColorScheme } from "react-native";

type ThemeMode = "light" | "dark";

interface ThemeColors {
  background: string;
  surface: string;
  primary: string;
  secondary: string;
  error: string;
  textPrimary: string;
  textSecondary: string;
  textOnPrimary: string;
  textSpecial?: string;
  container: string;
  primaryDisabled: string;
  primaryPressed: string;
  errorDisabled: string;
  errorPressed: string;
}

interface ThemeTypography {
  fontFamily: string;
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
  // Dark scale (más neutro, menos púrpura saturado)
  DARK_BG:        "#0D0F14",
  DARK_SURFACE:   "#151922",
  DARK_CONTAINER: "#1C2230",

  // Primary (violeta suave como en la imagen)
  PRIMARY_DARK:   "#6E63C6",
  PRIMARY_LIGHT:  "#8C82D9",

  // Secondary (gris lavanda)
  SECONDARY:      "#A0A3BD",

  // Light scale
  LIGHT_BG:       "#F4F5F7",
  LIGHT_SURFACE:  "#FFFFFF",
  LIGHT_CONTAINER:"#E6E8EC",

  // Extras
  TEXT_DARK:      "#0D0F14",
  TEXT_LIGHT:     "#FFFFFF",
  TEXT_MUTED:     "#7A8194",

  ERROR:          "#E5484D",
} as const;

const lightColors: ThemeColors = {
  background:      palette.LIGHT_BG,
  surface:         palette.LIGHT_SURFACE,
  container:       palette.LIGHT_CONTAINER,

  primary:         palette.PRIMARY_LIGHT,
  secondary:       palette.SECONDARY,
  error:           palette.ERROR,

  textPrimary:     palette.TEXT_DARK,
  textSecondary:   palette.TEXT_MUTED,
  textOnPrimary:   "#FFFFFF",

  textSpecial:     palette.PRIMARY_DARK,

  primaryDisabled: "#C7C9D9",
  primaryPressed:  palette.PRIMARY_DARK,

  errorDisabled:   "#F5A3A7",
  errorPressed:    "#C9373C",
};

const darkColors: ThemeColors = {
  background:      palette.DARK_BG,
  surface:         palette.DARK_SURFACE,
  container:       palette.DARK_CONTAINER,

  primary:         palette.PRIMARY_DARK,
  secondary:       palette.SECONDARY,
  error:           palette.ERROR,

  textPrimary:     "#EDEFF5",
  textSecondary:   "#A0A6B8",
  textOnPrimary:   "#0D0F14",

  textSpecial:     palette.PRIMARY_LIGHT,

  primaryDisabled: "#3A3F55",
  primaryPressed:  palette.PRIMARY_LIGHT,

  errorDisabled:   "#7F1D1D",
  errorPressed:    "#B91C1C",
};

const sharedTypography: ThemeTypography = {
  fontFamily:    "System",
  titleLg:       28,
  titleMd:       22,
  titleSm:       18,
  bodyLg:        16,
  bodyMd:        14,
  caption:       12,
  weightRegular: "400",
  weightMedium:  "500",
  weightBold:    "700",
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
  return mode === "dark" ? themes.dark : themes.light;
}

export function useAppTheme(): AppTheme {
  const mode = useColorScheme();
  return getAppTheme(mode);
}