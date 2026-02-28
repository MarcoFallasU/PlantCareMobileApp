import { StyleSheet } from "react-native";
import { COLORS } from "@/theme/colors";

const styles = StyleSheet.create({
  scroll: {
    backgroundColor: COLORS.SOFT_WHITE,
  },
  content: {
    flexGrow: 1,
    padding: 16,
  },

  header: {
    flexDirection: "row",
    gap: 12,
    backgroundColor: COLORS.MIDNIGHT_VIOLET,
    borderRadius: 16,
    padding: 14,
    marginBottom: 14,
  },
  avatar: {
    width: 84,
    height: 84,
    borderRadius: 42,
    borderWidth: 3,
    borderColor: COLORS.PRINCETON_ORANGE,
  },
  headerText: {
    flex: 1,
    justifyContent: "center",
  },
  name: {
    fontSize: 18,
    fontWeight: "800",
    color: COLORS.SOFT_WHITE,
  },
  nickname: {
    marginTop: 2,
    color: COLORS.SOFT_WHITE,
    opacity: 0.85,
  },

  badgesRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 10,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  badgeOrange: { backgroundColor: COLORS.PRINCETON_ORANGE },
  badgePlum: { backgroundColor: COLORS.ROYAL_PLUM },
  badgeGreen: {
    backgroundColor: COLORS.JUNGLE_GREEN,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  badgeText: {
    color: COLORS.SOFT_WHITE,
    fontWeight: "700",
    fontSize: 12,
  },

  statsRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 14,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.SOFT_WHITE,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.08)",
  },
  statNumber: {
    fontSize: 22,
    fontWeight: "900",
    color: COLORS.BERRY_LIPSTICK,
  },
  statLabel: {
    marginTop: 4,
    color: COLORS.MIDNIGHT_VIOLET,
    opacity: 0.8,
    fontWeight: "600",
  },

  card: {
    backgroundColor: COLORS.SOFT_WHITE,
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.08)",
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: COLORS.ROYAL_PLUM,
    marginBottom: 8,
  },
  cardText: {
    color: COLORS.MIDNIGHT_VIOLET,
    lineHeight: 20,
  },

  tagsWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  tag: {
    backgroundColor: "rgba(4, 167, 119, 0.14)",
    borderColor: COLORS.JUNGLE_GREEN,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  tagText: {
    color: COLORS.JUNGLE_GREEN,
    fontWeight: "700",
    fontSize: 12,
  },
});

export default styles;