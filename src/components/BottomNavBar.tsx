import { useAppTheme } from "@/theme/designSystem";
import { BlurView } from "expo-blur";
import React from "react";
import {
    StyleSheet,
    Text,
    TextStyle,
    TouchableOpacity,
    View,
    ViewStyle,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export interface TabConfig<T extends string> {
  key: T;
  label: string;
  icon?: string | React.ReactNode;
  tabStyle?: ViewStyle;
  tabActiveStyle?: ViewStyle;
  labelStyle?: TextStyle;
  labelActiveStyle?: TextStyle;
  iconStyle?: TextStyle;
  iconActiveStyle?: TextStyle;
}

interface BottomNavBarProps<T extends string> {
  activeTab: T;
  onTabPress: (key: T) => void;
  tabs: TabConfig<T>[];
  containerStyle?: ViewStyle;
}


export function BottomNavBar<T extends string>({
  activeTab,
  onTabPress,
  tabs,
  containerStyle,
}: BottomNavBarProps<T>) {
  const { colors, spacing, radius, typography } = useAppTheme();
  const insets = useSafeAreaInsets();

  const s = StyleSheet.create({
    wrapper: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      overflow: "hidden",
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: colors.primary + "30",
    },
    blur: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: colors.background + "CC",
    },
    inner: {
      flexDirection: "row",
      paddingBottom: insets.bottom + spacing.xs,
      paddingTop: spacing.sm,
      paddingHorizontal: spacing.md,
      gap: spacing.xs,
    },
    tabBase: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: spacing.sm,
      borderRadius: radius.xl,
      gap: spacing.xs,
    },
    labelBase: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightMedium,
      color: colors.textSecondary,
    },
    iconBase: {
      fontSize: 20,
    },
  });

  return (
    <View style={[s.wrapper, containerStyle]}>
      <BlurView intensity={60} tint="dark" style={s.blur} />
      <View style={s.inner}>
        {tabs.map((tab) => {
          const isActive = tab.key === activeTab;

          const resolvedTabStyle = isActive
            ? [s.tabBase, tab.tabStyle, tab.tabActiveStyle]
            : [s.tabBase, tab.tabStyle];

          const resolvedLabelStyle = isActive
            ? [s.labelBase, tab.labelStyle, tab.labelActiveStyle]
            : [s.labelBase, tab.labelStyle];

          const resolvedIconStyle = isActive
            ? [s.iconBase, tab.iconStyle, tab.iconActiveStyle]
            : [s.iconBase, tab.iconStyle];

          return (
            <TouchableOpacity
              key={tab.key}
              style={resolvedTabStyle}
              onPress={() => onTabPress(tab.key)}
              activeOpacity={0.75}
            >
              {tab.icon && typeof tab.icon === "string" ? (
                <Text style={resolvedIconStyle}>{tab.icon}</Text>
              ) : (
                tab.icon
              )}
              <Text style={resolvedLabelStyle}>{tab.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}