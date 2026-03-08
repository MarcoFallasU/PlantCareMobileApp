import { ColorSchemeName, useColorScheme } from "react-native";

type ThemeMode = "light" | "dark";

interface ThemeColors {
    background: string;
    textPrimary: string;
    textSecondary: string;
    primary: string;
    secondary: string;
}
interface ThemeSpacing {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
}

interface ThemeRadius {
    sm : number;
    md : number;
    lg : number;
    xl : number;
    full : number;
}

interface AppTheme {
    mode: ThemeMode;
    colors: ThemeColors;
    spacing: ThemeSpacing;
    radius: ThemeRadius;
}
const sharedSpacing: ThemeSpacing = {
    xs: "4px",
    sm: "8px",
    md: "12px",
    lg: "16px",
    xl: "24px"
};
const sharedRadius: ThemeRadius = {
    sm: 4,
    md: 8,
    lg: 16,
    xl: 24,
    full: 9999
};
const palette = {
  PRINCETON_ORANGE: "#F58025",
  BERRY_LIPSTICK:   "#d90368",
  ROYAL_PLUM:       "#820263",
  MIDNIGHT_VIOLET:  "#291720",
  JUNGLE_GREEN:     "#04a777",
  SOFT_WHITE:       "#fff8f0",
} as const;

const lightColors: ThemeColors = {
  background:    palette.SOFT_WHITE,
  textPrimary:   palette.MIDNIGHT_VIOLET,
  textSecondary: palette.ROYAL_PLUM,
  primary:       palette.BERRY_LIPSTICK,
  secondary:     palette.JUNGLE_GREEN,
};
const darkColors: ThemeColors = {
  background:    palette.MIDNIGHT_VIOLET,
  textPrimary:   palette.SOFT_WHITE,
  textSecondary: palette.JUNGLE_GREEN,
  primary:       palette.BERRY_LIPSTICK,
  secondary:     palette.PRINCETON_ORANGE,
};

const themes: Record<ThemeMode, { mode: ThemeMode; colors: ThemeColors; spacing: ThemeSpacing; radius: ThemeRadius }> = {
  light: {
    mode: "light",
    colors: lightColors,
    spacing: sharedSpacing,
    radius: sharedRadius
  },
  dark: {
    mode: "dark",
    colors: darkColors,
    spacing: sharedSpacing,
    radius: sharedRadius
  }
};

export function getAppTheme(mode: ColorSchemeName): AppTheme{
if (mode === "dark") {
    return themes.dark;
  }
  return themes.light;
}

export function useAppTheme(): AppTheme {
  const mode = useColorScheme();
  return getAppTheme(mode);
}