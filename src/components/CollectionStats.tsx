import { useAppTheme } from "@/theme/designSystem";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { TapedCard } from "./TapedCard";

interface StatItem {
  value: number | string;
  label: string;
  color?: string;
}

interface CollectionStatsProps {
  title?: string;
  stats: [StatItem, StatItem, StatItem];
}

export function CollectionStats({
  title = "Mi Colección",
  stats,
}: CollectionStatsProps) {
  const { colors, typography, spacing } = useAppTheme();

  const s = StyleSheet.create({
    grid: { flexDirection: "row" },
    item: { flex: 1, alignItems: "center" },
    divider: {
      width: 1,
      backgroundColor: colors.textPrimary,
      opacity: 0.15,
    },
    value: {
      fontSize: typography.titleMd,
      fontFamily: typography.fontFamily,
      fontWeight: typography.weightBold,
      color: colors.textOnSurface,
    },
    label: {
      fontSize: typography.caption - 1,
      fontFamily: typography.fontFamily,
      fontWeight: typography.weightRegular,
      color: colors.textSecondary,
      marginTop: 2,
      textAlign: "center",
    },
  });

  return (
    <TapedCard title={title}>
      <View style={s.grid}>
        {stats.map((stat, i) => (
          <React.Fragment key={i}>
            {i > 0 && <View style={s.divider} />}
            <View style={s.item}>
              <Text style={[s.value, stat.color ? { color: stat.color } : undefined]}>
                {stat.value}
              </Text>
              <Text style={s.label}>{stat.label}</Text>
            </View>
          </React.Fragment>
        ))}
      </View>
    </TapedCard>
  );
}