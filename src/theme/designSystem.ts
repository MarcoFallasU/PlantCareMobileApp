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

// ─── Palette (unchanged) ───────────────────────────────────────────────────
const palette = {
  DEEP_PURPLE:  "#10002B",
  DARK_PURPLE:  "#240046",
  MID_PURPLE:   "#3C096C",
  VIOLET:       "#5A189A",
  LIGHT_VIOLET: "#7B2CBF",
  LILAC:        "#9D4EDD",
  BLUE_LILAC:   "#7AA6E8",
  LIGHT_BLUE:   "#4CC9F0",
  TURQUOISE:    "#6ce76c",
  MINT_GREEN:   "#b9ffe3",
  LIGHT_GREEN:  "#e1faee",
  PASTEL_GREEN: "#ffffff",
} as const;

// ─── Light ─────────────────────────────────────────────────────────────────
// Strategy: near-white background, almost-neutral surfaces, VIOLET is the
// single dominant accent (like the yellow in the reference images).
// Secondary/turquoise is demoted — used only for positive indicators.
const lightColors: ThemeColors = {
  background:      "#FAFAFA",        // near-white, not tinted
  surface:         "#FFFFFF",        // pure white cards
  primary:         palette.VIOLET,   // THE accent — does all the work
  secondary:       palette.TURQUOISE,// streak / positive only
  error:           "#C62828",

  textPrimary:     "#0A0A0A",        // almost black — sharp contrast
  textSecondary:   "#6B6B6B",        // neutral mid-grey, not purple-tinted
  textOnPrimary:   "#FFFFFF",
  textSpecial:     palette.LILAC,    // lighter violet for subtle highlights

  container:       "#F2F2F2",        // neutral light grey containers

  primaryDisabled: "#C8A8EC",        // desaturated violet
  primaryPressed:  palette.MID_PURPLE,
  errorDisabled:   "#EF9A9A",
  errorPressed:    "#B71C1C",
};

// ─── Dark ──────────────────────────────────────────────────────────────────
// Strategy: very dark near-black background, LILAC is the single dominant
// accent. Surfaces are barely-lifted darks. Mint green demoted to positive only.
const darkColors: ThemeColors = {
  background:      "#0D0D0D",        // near-black, not purple-tinted
  surface:         "#1A1A1A",        // dark neutral surface
  primary:         palette.LILAC,    // THE accent in dark mode
  secondary:       palette.MINT_GREEN,
  error:           "#EF5350",

  textPrimary:     "#F5F5F5",        // near-white
  textSecondary:   "#888888",        // neutral mid-grey
  textOnPrimary:   "#0D0D0D",        // dark text on lilac buttons
  textSpecial:     palette.LIGHT_BLUE,

  container:       "#242424",        // slightly lifted dark neutral

  primaryDisabled: palette.LIGHT_VIOLET,
  primaryPressed:  palette.BLUE_LILAC,
  errorDisabled:   "#EF9A9A",
  errorPressed:    "#B71C1C",
};

// ─── Shared tokens (unchanged) ─────────────────────────────────────────────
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