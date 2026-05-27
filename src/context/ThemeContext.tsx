import { AppTheme, getAppTheme } from "@/theme/designSystem";
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";
import { useColorScheme } from "react-native";

const THEME_KEY = "app_theme_mode";

interface ThemeContextValue {
  theme: AppTheme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemMode = useColorScheme();
  const [mode, setMode] = useState<"light" | "dark">(systemMode ?? "dark");

  // Cargar preferencia guardada al iniciar
  useEffect(() => {
    AsyncStorage.getItem(THEME_KEY).then((saved) => {
      if (saved === "light" || saved === "dark") setMode(saved);
    });
  }, []);

  const toggleTheme = async () => {
    const next = mode === "dark" ? "light" : "dark";
    setMode(next);
    await AsyncStorage.setItem(THEME_KEY, next);
  };

  return (
    <ThemeContext.Provider value={{ theme: getAppTheme(mode), toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useAppThemeContext() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useAppThemeContext must be used inside ThemeProvider");
  return ctx;
}