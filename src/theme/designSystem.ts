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
  DEEP_PURPLE:     "#10002B",
  DARK_PURPLE:     "#240046",
  MID_PURPLE:      "#3C096C",
  VIOLET:          "#5A189A",
  LIGHT_VIOLET:    "#7B2CBF",
  LILAC:           "#9D4EDD",
  BLUE_LILAC:      "#7AA6E8",
  LIGHT_BLUE:      "#4CC9F0",
  TURQUOISE:       "#6ce76c",
  MINT_GREEN:      "#b9ffe3",
  LIGHT_GREEN:     "#e1faee",
  PASTEL_GREEN:    "#ffffff",
} as const;

const lightColors: ThemeColors = {
  background:      "#F5F0FF",
  surface:         "#FFFFFF",
  primary:         palette.VIOLET,
  secondary:       palette.TURQUOISE,
  error:           "#C62828",

  textPrimary:     palette.DEEP_PURPLE,
  textSecondary:   palette.MID_PURPLE,
  textOnPrimary:   "#FFFFFF",
  textSpecial:     palette.LIGHT_BLUE,

  container:       palette.PASTEL_GREEN,

  primaryDisabled: palette.LILAC,
  primaryPressed:  palette.MID_PURPLE,
  errorDisabled:   "#EF9A9A",
  errorPressed:    "#B71C1C",
};

const darkColors: ThemeColors = {
  background:      palette.DEEP_PURPLE,
  surface:         palette.DARK_PURPLE,
  primary:         palette.LILAC,
  secondary:       palette.MINT_GREEN,
  error:           "#EF5350",

  textPrimary:     palette.PASTEL_GREEN,
  textSecondary:   palette.LIGHT_BLUE,
  textOnPrimary:   palette.DEEP_PURPLE,
  textSpecial:     palette.TURQUOISE,

  container:       palette.MID_PURPLE,

  primaryDisabled: palette.LIGHT_VIOLET,
  primaryPressed:  palette.BLUE_LILAC,
  errorDisabled:   "#EF9A9A",
  errorPressed:    "#B71C1C",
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