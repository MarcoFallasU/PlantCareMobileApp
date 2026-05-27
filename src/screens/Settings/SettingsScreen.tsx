import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
    ActivityIndicator,
    Animated,
    Modal,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { User, userService } from "@/api/services/userService";
import { PaperToggle } from "@/components/PaperToggle";
import { useAppTheme } from "@/theme/designSystem";
import { SettingsStyles, useSettingsStyles } from "./SettingsScreenstyles";

const CURRENT_USER_ID = "user-1";
const STREAK_DAYS = 7;

type ActivePanel = "notifications" | "appearance" | null;

interface Achievement {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  earned: boolean;
}

const ACHIEVEMENTS: Achievement[] = [
  { icon: "feather",  label: "Pulgar Verde",  earned: true  },
  { icon: "award",    label: "Racha de Cuidado", earned: true  },
  { icon: "star",     label: "Experto Planta", earned: false },
];

interface NotificationState {
  waterReminders: boolean;
  careAlerts:     boolean;
  tips:           boolean;
}

interface ThemeState {
  mode: "light" | "dark";
}

export default function SettingsScreen() {
  const theme  = useAppTheme();
  const s      = useSettingsStyles(theme);
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors, typography, spacing } = theme;

  const [user,         setUser]        = useState<User | null>(null);
  const [loading,      setLoading]     = useState(true);
  const [activePanel,  setActivePanel] = useState<ActivePanel>(null);
  const [themeState,   setThemeState]  = useState<ThemeState>({ mode: "dark" });
  const [notifications, setNotifications] = useState<NotificationState>({
    waterReminders: true,
    careAlerts:     true,
    tips:           false,
  });

  const panelSlide = useRef(new Animated.Value(400)).current;

  const fetchUser = useCallback(async () => {
    try {
      const data = await userService.getById(CURRENT_USER_ID);
      setUser(data);
    } catch {
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchUser(); }, [fetchUser]);

  const openPanel = (panel: ActivePanel) => {
    setActivePanel(panel);
    panelSlide.setValue(400);
    Animated.spring(panelSlide, {
      toValue: 0,
      useNativeDriver: true,
      stiffness: 200,
      damping: 25,
    }).start();
  };

  const closePanel = () => {
    Animated.spring(panelSlide, {
      toValue: 400,
      useNativeDriver: true,
      stiffness: 200,
      damping: 25,
    }).start(() => setActivePanel(null));
  };

  const toggleNotification = (key: keyof NotificationState) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  if (loading) {
    return (
      <View style={s.centered}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <View style={[s.root, { paddingTop: insets.top }]}>
      <ScrollView
        style={s.scroll}
        contentContainerStyle={s.content}
        showsVerticalScrollIndicator={false}
      >
        <ProfileHeader
          user={user}
          s={s}
          colors={colors}
          typography={typography}
          spacing={spacing}
          onAvatarPress={() => router.push("/(tabs)/profile")}
        />

        <View>
          <Text style={s.sectionTitle}>Logros</Text>
          <View style={s.cardWrapper}>
            <View style={s.cardShadow} />
            <View style={[s.card, s.cardRotated1]}>
              <View style={s.achievementsRow}>
                {ACHIEVEMENTS.map((achievement, index) => (
                  <View
                    key={index}
                    style={[
                      s.achievementItem,
                      !achievement.earned && s.achievementItemDisabled,
                    ]}
                  >
                    <View style={s.achievementIconWrapper}>
                      <View style={s.achievementIconShadow} />
                      <View style={[
                        s.achievementIcon,
                        !achievement.earned && s.achievementIconInactive,
                      ]}>
                        <Feather
                          name={achievement.icon}
                          size={28}
                          color={achievement.earned ? colors.textOnPrimary : colors.textSecondary}
                        />
                      </View>
                    </View>
                    <Text style={s.achievementLabel}>{achievement.label}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        </View>

        <View style={s.cardWrapper}>
          <View style={s.cardShadow} />
          <View style={s.streakCard}>
            <View style={s.streakTape} />
            <View style={s.streakRow}>
              <View>
                <Text style={s.streakTitle}>Racha de Cuidado</Text>
                <Text style={s.streakSubtitle}>¡Seguí así!</Text>
              </View>
              <View style={{ alignItems: "flex-end" }}>
                <Text style={s.streakNumber}>{STREAK_DAYS}</Text>
                <Text style={s.streakDaysLabel}>días</Text>
              </View>
            </View>
            <View style={s.streakBars}>
              {Array.from({ length: 7 }).map((_, i) => (
                <View
                  key={i}
                  style={[s.streakBar, i >= STREAK_DAYS && s.streakBarEmpty]}
                />
              ))}
            </View>
          </View>
        </View>

        <View>
          <Text style={s.sectionTitle}>Configuración</Text>
          <View style={s.cardWrapper}>
            <View style={s.cardShadow} />
            <View style={[s.card, s.cardRotated3]}>
              <TouchableOpacity
                style={s.menuItem}
                onPress={() => openPanel("notifications")}
                activeOpacity={0.7}
              >
                <View style={s.menuItemLeft}>
                  <View style={s.menuItemIcon}>
                    <Feather name="bell" size={20} color={colors.textPrimary} />
                  </View>
                  <Text style={s.menuItemLabel}>Notificaciones</Text>
                </View>
                <Feather name="chevron-right" size={20} color={colors.textSecondary} />
              </TouchableOpacity>

              <TouchableOpacity
                style={[s.menuItem, s.menuItemLast]}
                onPress={() => openPanel("appearance")}
                activeOpacity={0.7}
              >
                <View style={s.menuItemLeft}>
                  <View style={s.menuItemIcon}>
                    <Feather name="moon" size={20} color={colors.textPrimary} />
                  </View>
                  <Text style={s.menuItemLabel}>Apariencia</Text>
                </View>
                <Feather name="chevron-right" size={20} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={s.appInfo}>
          <Text style={s.appInfoText}>Plantsy v1.0.0</Text>
          <Text style={s.appInfoText}>Hecho con amor para amantes de las plantas</Text>
        </View>
      </ScrollView>

      <Modal
        visible={activePanel !== null}
        transparent
        animationType="none"
        onRequestClose={closePanel}
      >
        <Animated.View
          style={[s.panelOverlay, { transform: [{ translateX: panelSlide }] }]}
        >
          {activePanel === "appearance" ? (
            <AppearancePanel
              s={s}
              colors={colors}
              typography={typography}
              spacing={spacing}
              insets={insets}
              themeState={themeState}
              setThemeState={setThemeState}
              onClose={closePanel}
            />
          ) : activePanel === "notifications" ? (
            <NotificationsPanel
              s={s}
              colors={colors}
              typography={typography}
              spacing={spacing}
              insets={insets}
              notifications={notifications}
              onToggle={toggleNotification}
              onClose={closePanel}
            />
          ) : null}
        </Animated.View>
      </Modal>
    </View>
  );
}

function ProfileHeader({
  user,
  s,
  colors,
  typography,
  spacing,
  onAvatarPress,
}: {
  user: User | null;
  s: SettingsStyles;
  colors: ReturnType<typeof useAppTheme>["colors"];
  typography: ReturnType<typeof useAppTheme>["typography"];
  spacing: ReturnType<typeof useAppTheme>["spacing"];
  onAvatarPress: () => void;
}) {
  return (
    <View style={s.profileHeader}>
      <View style={s.profileHeaderAccent} />
      <View style={s.profileRow}>
        <TouchableOpacity onPress={onAvatarPress} activeOpacity={0.8}>
          <View style={s.avatarWrapper}>
            <View style={s.avatarShadow} />
            <View style={s.avatar}>
              <Feather name="user" size={40} color={colors.textOnSurface} />
            </View>
          </View>
        </TouchableOpacity>

        <View style={s.profileInfo}>
          <Text style={s.profileName}>
            {user?.nombre ?? "Plant Parent"}
          </Text>
          <Text style={s.profileSince}>
            {user?.createdAt ? `Desde ${user.createdAt}` : "Amante de las plantas"}
          </Text>
          <View style={s.badgesRow}>
            <View style={[s.badge, s.badgePrimary]}>
              <Text style={s.badgeText}>
                {user?.categoriasPlantas?.length ?? 0} Plantas
              </Text>
            </View>
            <View style={[s.badge, s.badgeAccent]}>
              <Text style={s.badgeText}>12 Registros</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

function AppearancePanel({
  s,
  colors,
  typography,
  spacing,
  insets,
  themeState,
  setThemeState,
  onClose,
}: {
  s: SettingsStyles;
  colors: ReturnType<typeof useAppTheme>["colors"];
  typography: ReturnType<typeof useAppTheme>["typography"];
  spacing: ReturnType<typeof useAppTheme>["spacing"];
  insets: ReturnType<typeof useSafeAreaInsets>;
  themeState: { mode: "light" | "dark" };
  setThemeState: (v: { mode: "light" | "dark" }) => void;
  onClose: () => void;
}) {
  return (
    <View style={[s.panelOverlay, { paddingTop: insets.top }]}>
      <View style={s.panelHeader}>
        <View style={s.panelHeaderAccent} />
        <View style={s.panelHeaderRow}>
          <View>
            <View style={s.panelBackBtnShadow} />
            <TouchableOpacity
              style={s.panelBackBtn}
              onPress={onClose}
              activeOpacity={0.8}
            >
              <Feather name="arrow-left" size={20} color={colors.textPrimary} />
            </TouchableOpacity>
          </View>
          <Text style={s.panelTitle}>Apariencia</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={s.panelContent}>
        <View>
          <Text style={s.sectionTitle}>Tema</Text>
          <View style={s.cardWrapper}>
            <View style={s.cardShadow} />
            <View style={[s.card, s.cardRotated1]}>
              <View style={s.themeGrid}>
                {(["light", "dark"] as const).map((mode) => {
                  const isActive = themeState.mode === mode;
                  return (
                    <TouchableOpacity
                      key={mode}
                      style={[s.themeOption, isActive && s.themeOptionActive]}
                      onPress={() => setThemeState({ mode })}
                      activeOpacity={0.8}
                    >
                      {isActive && (
                        <View style={s.themeCheckBadge}>
                          <Text style={s.themeCheckText}>✓</Text>
                        </View>
                      )}
                      <View style={[
                        s.themeOptionIconBox,
                        isActive && s.themeOptionIconBoxActive,
                      ]}>
                        <Feather
                          name={mode === "light" ? "sun" : "moon"}
                          size={24}
                          color={colors.textPrimary}
                        />
                      </View>
                      <Text style={[
                        s.themeOptionLabel,
                        isActive && s.themeOptionLabelActive,
                      ]}>
                        {mode === "light" ? "Claro" : "Oscuro"}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </View>
        </View>

        <View>
          <Text style={s.sectionTitle}>Vista previa</Text>
          <View style={s.cardWrapper}>
            <View style={s.cardShadow} />
            <View style={[s.card, { transform: [{ rotate: "-0.5deg" }] }, { padding: spacing.lg }]}>
              <View style={s.infoPaperCard}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.md, marginBottom: spacing.md }}>
                  <View style={{ width: 40, height: 40, backgroundColor: colors.primary, borderWidth: 2, borderColor: colors.textPrimary }} />
                  <View style={{ flex: 1, gap: spacing.xs }}>
                    <View style={{ height: 10, backgroundColor: colors.textPrimary, opacity: 0.2, width: "75%" }} />
                    <View style={{ height: 8, backgroundColor: colors.textPrimary, opacity: 0.1, width: "50%" }} />
                  </View>
                </View>
                <View style={{ flexDirection: "row", gap: spacing.sm }}>
                  <View style={{ paddingHorizontal: spacing.sm, paddingVertical: 2, borderWidth: 2, borderColor: colors.textPrimary, backgroundColor: colors.primary }}>
                    <Text style={{ fontFamily: typography.fontFamily, fontSize: typography.caption - 1, fontWeight: typography.weightBold, color: colors.textOnPrimary }}>
                      Primario
                    </Text>
                  </View>
                  <View style={{ paddingHorizontal: spacing.sm, paddingVertical: 2, borderWidth: 2, borderColor: colors.textPrimary, backgroundColor: colors.accent }}>
                    <Text style={{ fontFamily: typography.fontFamily, fontSize: typography.caption - 1, fontWeight: typography.weightBold, color: colors.textOnSurface }}>
                      Acento
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

function NotificationsPanel({
  s,
  colors,
  typography,
  spacing,
  insets,
  notifications,
  onToggle,
  onClose,
}: {
  s: SettingsStyles;
  colors: ReturnType<typeof useAppTheme>["colors"];
  typography: ReturnType<typeof useAppTheme>["typography"];
  spacing: ReturnType<typeof useAppTheme>["spacing"];
  insets: ReturnType<typeof useSafeAreaInsets>;
  notifications: { waterReminders: boolean; careAlerts: boolean; tips: boolean };
  onToggle: (key: "waterReminders" | "careAlerts" | "tips") => void;
  onClose: () => void;
}) {
  const notifItems = [
    {
      key:      "waterReminders" as const,
      icon:     "droplet" as const,
      iconBox:  s.notifIconBoxAccent,
      iconColor: colors.accent,
      label:    "Recordatorios de riego",
      subtitle: "Avisame cuando las plantas necesiten agua",
    },
    {
      key:      "careAlerts" as const,
      icon:     "bell" as const,
      iconBox:  s.notifIconBoxSecondary,
      iconColor: colors.secondary,
      label:    "Alertas de cuidado",
      subtitle: "Notificaciones de salud y cuidado",
    },
    {
      key:      "tips" as const,
      icon:     "star" as const,
      iconBox:  s.notifIconBoxPrimary,
      iconColor: colors.primary,
      label:    "Consejos de plantas",
      subtitle: "Tips semanales de cuidado",
    },
  ];

  return (
    <View style={[s.panelOverlay, { paddingTop: insets.top }]}>
      <View style={[s.panelHeader, { backgroundColor: colors.accent }]}>
        <View style={[s.panelHeaderAccent, { backgroundColor: colors.primary }]} />
        <View style={s.panelHeaderRow}>
          <View>
            <View style={s.panelBackBtnShadow} />
            <TouchableOpacity
              style={s.panelBackBtn}
              onPress={onClose}
              activeOpacity={0.8}
            >
              <Feather name="arrow-left" size={20} color={colors.textPrimary} />
            </TouchableOpacity>
          </View>
          <Text style={s.panelTitle}>Notificaciones</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={s.panelContent}>
        <View>
          <Text style={s.sectionTitle}>Recordatorios</Text>
          <View style={s.cardWrapper}>
            <View style={s.cardShadow} />
            <View style={[s.card, s.cardRotated1]}>
              {notifItems.map((item, index) => (
                <View
                  key={item.key}
                  style={[
                    s.notifItem,
                    index === notifItems.length - 1 && s.notifItemLast,
                  ]}
                >
                  <View style={s.notifItemLeft}>
                    <View style={[s.notifIconBox, item.iconBox]}>
                      <Feather name={item.icon} size={20} color={item.iconColor} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={s.notifLabel}>{item.label}</Text>
                      <Text style={s.notifSubtitle}>{item.subtitle}</Text>
                    </View>
                  </View>
                  <PaperToggle
                    value={notifications[item.key]}
                    onValueChange={() => onToggle(item.key)}
                  />
                </View>
              ))}
            </View>
          </View>
        </View>

        <View style={s.cardWrapper}>
          <View style={s.cardShadow} />
          <View style={s.infoPaperCard}>
            <Text style={s.infoText}>
              Las notificaciones te ayudan a mantener tus plantas saludables. Podés cambiar estas preferencias en cualquier momento.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}