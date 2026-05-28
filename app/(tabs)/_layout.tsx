import { BottomNavBar, NavTab } from "@/components/BottomNavBar";
import { Tabs, usePathname, useRouter } from "expo-router";

const PATH_TO_TAB: Record<string, NavTab> = {
  "/":           "home",
  "/identify":   "identify",
  "/plant-list": "plant-list",
  "/settings":   "settings",
  "/chat":       "chat"
};

function TabBarConnected() {
  const router   = useRouter();
  const pathname = usePathname();

  const activeTab: NavTab = PATH_TO_TAB[pathname] ?? "home";

  const handleTabPress = (tab: NavTab) => {
    const paths: Record<NavTab, string> = {
      home:       "/",
      identify:   "/identify",
      "plant-list": "/plant-list",
      settings:   "/settings",
      chat:       "/chat"
    };
    router.push(paths[tab] as any);
  };

  return <BottomNavBar activeTab={activeTab} onTabPress={handleTabPress} />;
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={() => <TabBarConnected />}
    >
      <Tabs.Screen name="index"      />
      <Tabs.Screen name="identify"   />
      <Tabs.Screen name="plant-list" />
      <Tabs.Screen name="settings" />
    </Tabs>
  );
}