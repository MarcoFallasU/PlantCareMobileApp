import { ThemeProvider } from "@/context/ThemeContext";
import { ChatProvider } from "@/context/chatContext";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { View } from "react-native";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Ransom:               require("../src/theme/Ransom.ttf"),
    "DeathSubway-Regular": require("../src/theme/DeathSubway-Regular.ttf"),
    Pinkend:              require("../src/theme/Pinkend.ttf"),
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return <View style={{ flex: 1 }} />;
  }

  return (
    <ThemeProvider>
      <ChatProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="editProfileRoute" />
          <Stack.Screen name="chat" />
        </Stack>
      </ChatProvider>
    </ThemeProvider>
  );
}