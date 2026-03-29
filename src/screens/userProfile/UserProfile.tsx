import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { User, userService } from "@/api/services/userService";
import { BottomNavBar, TabConfig } from "@/components/BottomNavBar";
import PlantList from "@/screens/UserPlantList/UserPlantList";
import { useAppTheme } from "@/theme/designSystem";
import { useProfilesStyles } from "./UserProfileStyles";

// ─── Constantes ───────────────────────────────────────────────────────────────

const CURRENT_USER_ID = "user-1";

const EXPANDED_HEADER = 180;
const COLLAPSED_HEADER = 72;
const SCROLL_DISTANCE = EXPANDED_HEADER - COLLAPSED_HEADER;
const TAB_HEIGHT = 52;

type NavTab = "home" | "profile" | "plants";

interface ActivityItem {
  id: number;
  type: "watering" | "new_plant" | "photo";
  title: string;
  subtitle: string;
  icon?: string;
  image?: string;
}

const ACTIVITY_FEED: ActivityItem[] = [
  { id: 1, type: "watering", title: "Regaste tu Monstera", subtitle: "Hace 2 horas", icon: "💧" },
  { id: 2, type: "new_plant", title: "Nueva planta registrada", subtitle: "Pothos Dorado", icon: "🌱" },
  { id: 3, type: "photo", title: "Foto publicada", subtitle: "Suculenta en flor", image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=100&h=100&fit=crop" },
  { id: 4, type: "watering", title: "Regaste 3 plantas", subtitle: "Ayer", icon: "💧" },
  { id: 5, type: "photo", title: "Foto publicada", subtitle: "Mi jardin de aromaticas", image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=100&h=100&fit=crop" },
  { id: 6, type: "new_plant", title: "Nueva planta registrada", subtitle: "Lavanda francesa", icon: "🌱" },
  { id: 7, type: "watering", title: "Regaste tu Ficus", subtitle: "Hace 3 dias", icon: "💧" },
  { id: 8, type: "photo", title: "Foto publicada", subtitle: "Cactus al atardecer", image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=100&h=100&fit=crop" },
];

// ─── Componente principal ─────────────────────────────────────────────────────

export default function ProfileScreen() {
  const s = useProfilesStyles();
  const { colors, typography, mode } = useAppTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const [activeInnerTab, setActiveInnerTab] = useState<"profile" | "activity">("profile");
  const [activeNavTab, setActiveNavTab] = useState<NavTab>("profile");
  const scrollY = useRef(new Animated.Value(0)).current;

  // ── Carga del usuario ─────────────────────────────────────────────────────

  const fetchUser = useCallback(async () => {
    try {
      const data = await userService.getById(CURRENT_USER_ID);
      console.log("Usuario cargado:", JSON.stringify(data)); // ← agregá esto
      setUser(data);
    } catch (e) {
      
      console.error("Error cargando usuario:", e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  // ── Animaciones ───────────────────────────────────────────────────────────

  const headerHeight = scrollY.interpolate({ inputRange: [0, SCROLL_DISTANCE], outputRange: [EXPANDED_HEADER, COLLAPSED_HEADER], extrapolate: "clamp" });
  const avatarSize = scrollY.interpolate({ inputRange: [0, SCROLL_DISTANCE], outputRange: [80, 40], extrapolate: "clamp" });
  const avatarTop = scrollY.interpolate({ inputRange: [0, SCROLL_DISTANCE], outputRange: [insets.top + 36, insets.top + 14], extrapolate: "clamp" });
  const nameInfoLeft = scrollY.interpolate({ inputRange: [0, SCROLL_DISTANCE], outputRange: [108, 60], extrapolate: "clamp" });
  const expandedNameOpacity = scrollY.interpolate({ inputRange: [0, SCROLL_DISTANCE * 0.5], outputRange: [1, 0], extrapolate: "clamp" });
  const compactNameOpacity = scrollY.interpolate({ inputRange: [SCROLL_DISTANCE * 0.5, SCROLL_DISTANCE], outputRange: [0, 1], extrapolate: "clamp" });
  const gradientOpacity = scrollY.interpolate({ inputRange: [0, SCROLL_DISTANCE], outputRange: [1, 0.6], extrapolate: "clamp" });

  const contentTop = EXPANDED_HEADER + 8 + TAB_HEIGHT + 8;

  const NAV_TABS: TabConfig<NavTab>[] = [
    {
      key: "home",
      label: "Inicio",
      icon: "🏠",
      tabActiveStyle: { backgroundColor: colors.secondary + "25" },
      labelStyle: { color: colors.textSecondary, fontFamily: typography.fontFamily, fontSize: typography.caption },
      labelActiveStyle: { color: colors.secondary, fontWeight: typography.weightBold },
    },
    {
      key: "profile",
      label: "Mi Perfil",
      icon: "👤",
      tabActiveStyle: { backgroundColor: colors.primary, shadowColor: colors.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.45, shadowRadius: 10, elevation: 8 },
      labelStyle: { color: colors.textSecondary, fontFamily: typography.fontFamily, fontSize: typography.caption },
      labelActiveStyle: { color: colors.textOnPrimary, fontWeight: typography.weightBold },
    },
    {
      key: "plants",
      label: "Mis Plantas",
      icon: "🌿",
      tabActiveStyle: { backgroundColor: colors.primary + "25" },
      labelStyle: { color: colors.textSecondary, fontFamily: typography.fontFamily, fontSize: typography.caption },
      labelActiveStyle: { color: colors.primary, fontWeight: typography.weightBold },
    },
  ];

  const gradientColors =
    mode === "dark"
      ? ([colors.primary + "FF", colors.background + "00"] as const)
      : (["#9333EA", colors.background + "00"] as const);

  // ── Loading state ─────────────────────────────────────────────────────────

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: colors.background }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  // Fallback si la API falla
  const displayUser = user ?? {
    nombre: "—",
    apodo: "—",
    cantidadAmigos: 0,
    racha: 0,
    cumpleanos: "—",
    image: undefined,
    privacidad: "Público",
    descripcion: "—",
    plantaFavorita: "—",
    categoriasPlantas: [],
  };

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <View style={s.root}>

      <Animated.View
        pointerEvents="none"
        style={{ position: "absolute", top: 0, left: 0, right: 0, height: EXPANDED_HEADER + 80, opacity: gradientOpacity, zIndex: 0 }}
      >
        <LinearGradient colors={gradientColors} style={{ flex: 1 }} start={{ x: 0.5, y: 0 }} end={{ x: 0.5, y: 1 }} />
      </Animated.View>

      <Animated.View style={[s.headerAnimated, { height: headerHeight }]}>
        <BlurView intensity={40} tint={mode === "dark" ? "dark" : "light"} style={s.headerBlur} />

        <Animated.View style={[s.headerCompactTitle, { opacity: compactNameOpacity }]}>
          <Text style={s.name}>{displayUser.nombre}</Text>
        </Animated.View>

        <Animated.View style={[s.headerAvatarWrapper, { top: avatarTop, width: avatarSize, height: avatarSize }]}>
          <Animated.Image
            source={{ uri: displayUser.image ?? "https://picsum.photos/seed/user/200" }}
            style={[s.headerAvatar, { width: avatarSize, height: avatarSize }]}
          />
          <View style={s.avatarRachaBadge}>
            <Text style={s.avatarRachaBadgeText}>{displayUser.racha}🔥</Text>
          </View>
        </Animated.View>

        <Animated.View style={[s.headerExpandedInfo, { left: nameInfoLeft, opacity: expandedNameOpacity }]}>
          <Text style={s.name}>{displayUser.nombre}</Text>
          <Text style={s.nickname}>@{displayUser.apodo}</Text>
        </Animated.View>
      </Animated.View>

      {activeNavTab === "profile" && (
        <Animated.View style={[s.tabBarAnimated, { top: headerHeight, height: TAB_HEIGHT }]}>
          <BlurView intensity={50} tint={mode === "dark" ? "dark" : "light"} style={s.tabBarBlur} />
          <View style={s.tabBarInner}>
            {(["profile", "activity"] as const).map((tab) => {
              const isActive = activeInnerTab === tab;
              return (
                <TouchableOpacity key={tab} onPress={() => setActiveInnerTab(tab)} style={isActive ? s.tabButtonActive : s.tabButton}>
                  <Text style={isActive ? s.tabLabelActive : s.tabLabel}>
                    {tab === "profile" ? "Perfil" : "Actividad"}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </Animated.View>
      )}

      {activeNavTab === "plants" ? (
        <View style={{ flex: 1, marginTop: EXPANDED_HEADER }}>
          <PlantList />
        </View>
      ) : (
        <Animated.ScrollView
          contentContainerStyle={[s.content, { paddingTop: contentTop }]}
          scrollEventThrottle={16}
          onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: false })}
          showsVerticalScrollIndicator={false}
        >
          {activeInnerTab === "profile" ? (
            <ProfileTab s={s} user={displayUser} onEditPress={() => router.push("/editProfileRoute")} />
          ) : (
            <ActivityTab s={s} />
          )}
        </Animated.ScrollView>
      )}

      <BottomNavBar<NavTab> activeTab={activeNavTab} onTabPress={setActiveNavTab} tabs={NAV_TABS} />
    </View>
  );
}

// ─── Sub-componentes ──────────────────────────────────────────────────────────

function ProfileTab({
  s,
  user,
  onEditPress,
}: {
  s: ReturnType<typeof useProfilesStyles>;
  user: Partial<User>;
  onEditPress: () => void;
}) {
  return (
    <>
      <View style={s.statsRow}>
        <View style={s.statCard}>
          <Text style={s.statNumber}>{user.categoriasPlantas?.length ?? 0}</Text>
          <Text style={s.statLabel}>Plantas</Text>
        </View>
        <TouchableOpacity style={s.touchableStatCard}>
          <Text style={s.statNumberOnPrimary}>{user.cantidadAmigos ?? 0}</Text>
          <Text style={s.touchableStatLabel}>Amigos</Text>
        </TouchableOpacity>
        <View style={s.statCard}>
          <Text style={s.statNumber}>{user.racha ?? 0}🔥</Text>
          <Text style={s.statLabel}>Racha</Text>
        </View>
      </View>

      <TouchableOpacity style={s.editProfileButton} onPress={onEditPress}>
        <Text style={s.editProfileButtonText}>✏️ Editar perfil</Text>
      </TouchableOpacity>

      <View style={s.badgesRow}>
        <View style={s.badgeSecondary}><Text style={s.badgeTextOnSecondary}>🌱 Activa</Text></View>
        <View style={s.badgeFilled}><Text style={s.badgeText}>🔓 {user.privacidad ?? "Público"}</Text></View>
        <View style={s.badgeOutline}><Text style={s.badgeTextOutline}>🎂 {user.cumpleanos ?? "—"}</Text></View>
      </View>

      <View style={s.card}>
        <Text style={s.cardTitle}>Bio</Text>
        <Text style={s.cardText}>{user.descripcion ?? "—"}</Text>
      </View>

      <View style={[s.infoRow, s.infoRowAccentLeft]}>
        <View style={s.infoRowIconWrapSecondary}><Text style={s.infoRowEmoji}>🌿</Text></View>
        <View style={s.infoRowText}>
          <Text style={s.cardText}>Planta favorita</Text>
          <Text style={s.cardTitle}>{user.plantaFavorita ?? "—"}</Text>
        </View>
      </View>

      <View style={[s.infoRow, s.infoRowAccentSpecial]}>
        <View style={s.infoRowIconWrapSpecial}><Text style={s.infoRowEmoji}>🎂</Text></View>
        <View style={s.infoRowText}>
          <Text style={s.cardText}>Cumpleaños</Text>
          <Text style={s.cardTitle}>{user.cumpleanos ?? "—"}</Text>
        </View>
      </View>

      <View style={s.card}>
        <Text style={s.cardTitle}>Categorías</Text>
        <View style={s.tagsWrap}>
          {(user.categoriasPlantas ?? []).map((cat) => (
            <View key={cat} style={s.tag}><Text style={s.tagText}>{cat}</Text></View>
          ))}
        </View>
      </View>
    </>
  );
}

function ActivityTab({ s }: { s: ReturnType<typeof useProfilesStyles> }) {
  return (
    <>
      {ACTIVITY_FEED.map((item) => (
        <View key={item.id} style={s.activityItem}>
          {item.image ? (
            <Image source={{ uri: item.image }} style={s.activityThumb} />
          ) : (
            <View style={item.type === "watering" ? s.activityIconWrapWatering : s.activityIconWrapPlant}>
              <Text style={s.activityEmoji}>{item.icon}</Text>
            </View>
          )}
          <View style={s.activityTextWrap}>
            <Text numberOfLines={1} style={s.activityTitle}>{item.title}</Text>
            <Text numberOfLines={1} style={s.activitySubtitle}>{item.subtitle}</Text>
          </View>
          <View style={item.type === "watering" ? s.activityDotWatering : item.type === "new_plant" ? s.activityDotPlant : s.activityDotPhoto} />
        </View>
      ))}
    </>
  );
}