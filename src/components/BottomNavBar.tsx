import { Feather } from "@expo/vector-icons";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Animated,
  LayoutChangeEvent,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useAppTheme } from "@/theme/designSystem";

export type NavTab = "home" | "plant-list"  | "identify" |"chat" | "settings" ;

interface NavItem {
  key: NavTab;
  label: string;
  icon: keyof typeof Feather.glyphMap;
  activeColor: string;
}

interface BottomNavBarProps {
  activeTab: NavTab;
  onTabPress: (tab: NavTab) => void;
}

export function BottomNavBar({ activeTab, onTabPress }: BottomNavBarProps) {
  const { colors, typography, spacing } = useAppTheme();
  const insets = useSafeAreaInsets();

  const NAV_ITEMS: NavItem[] = [
    { key: "home",       label: "Home",       icon: "home",    activeColor: colors.primary    },
    { key: "plant-list", label: "Plant List", icon: "archive",    activeColor: colors.secondary  },
    { key: "identify",   label: "Identify",   icon: "camera",  activeColor: colors.accent     },
    { key: "chat",       label: "Chat",       icon: "message-circle", activeColor: colors.accent },
    { key: "settings",   label: "Settings",   icon: "settings", activeColor: colors.accent },
      
  ];

  const activeIndex = NAV_ITEMS.findIndex((i) => i.key === activeTab);

  const tabWidths = useRef<number[]>([]);
  const tabOffsets = useRef<number[]>([]);
  const measuredCount = useRef(0);
  const allMeasured = useRef(false);

  const translateX = useRef(new Animated.Value(0)).current;
  const [indicatorColor, setIndicatorColor] = useState(NAV_ITEMS[activeIndex].activeColor);

  const animateToTab = useCallback((index: number) => {
    if (!allMeasured.current) return;
    setIndicatorColor(NAV_ITEMS[index].activeColor);
    Animated.spring(translateX, {
      toValue: tabOffsets.current[index] ?? 0,
      useNativeDriver: true,
      stiffness: 400,
      damping: 30,
    }).start();
  }, [translateX, colors.primary, colors.accent, colors.secondary, colors.primaryPressed]);

  useEffect(() => {
    animateToTab(activeIndex);
  }, [activeIndex, animateToTab]);

  const handleLayout = (index: number, event: LayoutChangeEvent) => {
    const { x, width } = event.nativeEvent.layout;
    tabOffsets.current[index] = x;
    tabWidths.current[index] = width;
    measuredCount.current += 1;
    if (measuredCount.current >= NAV_ITEMS.length) {
      allMeasured.current = true;
      translateX.setValue(tabOffsets.current[activeIndex] ?? 0);
      setIndicatorColor(NAV_ITEMS[activeIndex].activeColor);
    }
  };

  const tabWidth = tabWidths.current[activeIndex] ?? 80;
  const indicatorSize = tabWidth - 16;

  const styles = StyleSheet.create({
    container: {
      backgroundColor: colors.surface,
      borderTopWidth: 2,
      borderTopColor: colors.textPrimary,
      paddingBottom: insets.bottom,
    },
    inner: {
      flexDirection: "row",
      position: "relative",
    },
    indicatorWrapper: {
      position: "absolute",
      top: 6,
      bottom: 6,
      left: 8,
      width: indicatorSize,
      zIndex: 0,
    },
    indicator: {
      flex: 1,
      borderWidth: 3,
      borderColor: colors.textPrimary,
      transform: [{ rotate: "-2deg" }],
    },
    tab: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: spacing.sm + 2,
      gap: spacing.xs,
      zIndex: 1,
    },
    label: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightMedium,
      color: colors.textSecondary,
    },
    labelActive: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightBold,
      color: colors.textOnSurface,
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.inner}>
        <Animated.View style={[styles.indicatorWrapper, { transform: [{ translateX }] }]}>
          <View style={[styles.indicator, { backgroundColor: indicatorColor }]} />
        </Animated.View>

        {NAV_ITEMS.map((item, index) => {
          const isActive = item.key === activeTab;
          return (
            <TouchableOpacity
              key={item.key}
              style={styles.tab}
              onPress={() => onTabPress(item.key)}
              activeOpacity={0.7}
              onLayout={(e) => handleLayout(index, e)}
            >
              <Feather name={item.icon} size={28} color={colors.textOnSurface} />
              <Text style={isActive ? styles.labelActive : styles.label}>
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}