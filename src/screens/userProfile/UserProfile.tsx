import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Image,
  LayoutChangeEvent,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { User, userService } from "@/api/services/userService";
import { useAppTheme } from "@/theme/designSystem";
import { ProfilesStyles, SW, useProfilesStyles } from "./UserProfileStyles";

const CURRENT_USER_ID = "user-1";
const EXPANDED_HEADER  = 180;
const COLLAPSED_HEADER = 72;
const SCROLL_DISTANCE  = EXPANDED_HEADER - COLLAPSED_HEADER;
const TAB_HEIGHT       = 48;

type InnerTab = "profile" | "activity";

interface ActivityItem {
  id: number;
  type: "watering" | "new_plant" | "photo";
  title: string;
  subtitle: string;
  image?: string;
}

const ACTIVITY_FEED: ActivityItem[] = [
  { id: 1, type: "watering",  title: "Regaste tu Monstera",     subtitle: "Hace 2 horas" },
  { id: 2, type: "new_plant", title: "Nueva planta registrada", subtitle: "Pothos Dorado" },
  { id: 3, type: "photo",     title: "Foto publicada",          subtitle: "Suculenta en flor", image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=100&h=100&fit=crop" },
  { id: 4, type: "watering",  title: "Regaste 3 plantas",       subtitle: "Ayer" },
  { id: 5, type: "photo",     title: "Foto publicada",          subtitle: "Mi jardín aromático", image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=100&h=100&fit=crop" },
  { id: 6, type: "new_plant", title: "Nueva planta registrada", subtitle: "Lavanda francesa" },
  { id: 7, type: "watering",  title: "Regaste tu Ficus",        subtitle: "Hace 3 días" },
  { id: 8, type: "photo",     title: "Foto publicada",          subtitle: "Cactus al atardecer", image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=100&h=100&fit=crop" },
];

const INNER_TABS: { key: InnerTab; label: string }[] = [
  { key: "profile",  label: "Perfil"    },
  { key: "activity", label: "Actividad" },
];

function InnerTabBar({
  activeTab,
  onTabPress,
}: {
  activeTab: InnerTab;
  onTabPress: (tab: InnerTab) => void;
}) {
  const theme = useAppTheme();
  const { colors, typography } = theme;

  const tabOffsets    = useRef<number[]>([]);
  const tabWidths     = useRef<number[]>([]);
  const measuredCount = useRef(0);
  const allMeasured   = useRef(false);
  const translateX    = useRef(new Animated.Value(0)).current;
  const activeIndex   = INNER_TABS.findIndex((t) => t.key === activeTab);

  const animateToTab = useCallback((index: number) => {
    if (!allMeasured.current) return;
    Animated.spring(translateX, {
      toValue: tabOffsets.current[index] ?? 0,
      useNativeDriver: true,
      stiffness: 400,
      damping: 30,
    }).start();
  }, [translateX]);

  useEffect(() => {
    animateToTab(activeIndex);
  }, [activeIndex, animateToTab]);

  const handleLayout = (index: number, e: LayoutChangeEvent) => {
    const { x, width } = e.nativeEvent.layout;
    tabOffsets.current[index] = x;
    tabWidths.current[index]  = width;
    measuredCount.current += 1;
    if (measuredCount.current >= INNER_TABS.length) {
      allMeasured.current = true;
      translateX.setValue(tabOffsets.current[activeIndex] ?? 0);
    }
  };

  const indicatorWidth = (tabWidths.current[activeIndex] ?? 0) - 16;

  return (
    <View style={{ flex: 1, flexDirection: "row", position: "relative" }}>
      <Animated.View
        style={{
          position: "absolute",
          top: 5, bottom: 5, left: 8,
          width: indicatorWidth,
          zIndex: 0,
          transform: [{ translateX }],
        }}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: colors.primary,
            borderWidth: 2,
            borderColor: colors.textPrimary,
            transform: [{ rotate: "-1.5deg" }],
          }}
        />
      </Animated.View>

      {INNER_TABS.map((tab, index) => {
        const isActive = tab.key === activeTab;
        return (
          <TouchableOpacity
            key={tab.key}
            onPress={() => onTabPress(tab.key)}
            activeOpacity={0.7}
            onLayout={(e) => handleLayout(index, e)}
            style={{ flex: 1, alignItems: "center", justifyContent: "center", zIndex: 1 }}
          >
            <Text
              style={{
                fontFamily:  typography.fontFamily,
                fontSize:    typography.bodyMd,
                fontWeight:  isActive ? typography.weightBold : typography.weightMedium,
                color:       colors.textOnSurface,
              }}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

export default function ProfileScreen() {
  const theme  = useAppTheme();
  const s      = useProfilesStyles(theme);
  const { colors } = theme;
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [user,           setUser]          = useState<User | null>(null);
  const [loading,        setLoading]       = useState(true);
  const [activeInnerTab, setActiveInnerTab] = useState<InnerTab>("profile");
  const scrollY = useRef(new Animated.Value(0)).current;

  const fetchUser = useCallback(async () => {
    try {
      const data = await userService.getById(CURRENT_USER_ID);
      setUser(data);
    } catch (e) {
      console.error("Error cargando usuario:", e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchUser(); }, [fetchUser]);

  const headerHeight = scrollY.interpolate({
    inputRange:  [0, SCROLL_DISTANCE],
    outputRange: [EXPANDED_HEADER, COLLAPSED_HEADER],
    extrapolate: "clamp",
  });
  const avatarSize = scrollY.interpolate({
    inputRange:  [0, SCROLL_DISTANCE],
    outputRange: [72, 38],
    extrapolate: "clamp",
  });
  const avatarTop = scrollY.interpolate({
    inputRange:  [0, SCROLL_DISTANCE],
    outputRange: [insets.top + 40, insets.top + 16],
    extrapolate: "clamp",
  });
  const expandedNameOpacity = scrollY.interpolate({
    inputRange:  [0, SCROLL_DISTANCE * 0.5],
    outputRange: [1, 0],
    extrapolate: "clamp",
  });
  const compactNameOpacity = scrollY.interpolate({
    inputRange:  [SCROLL_DISTANCE * 0.5, SCROLL_DISTANCE],
    outputRange: [0, 1],
    extrapolate: "clamp",
  });

  const contentTop = EXPANDED_HEADER + TAB_HEIGHT + 16;

  if (loading) {
    return (
      <View style={s.centered}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  const u = user ?? {
    nombre:            "—",
    apodo:             "—",
    cantidadAmigos:    0,
    racha:             0,
    cumpleanos:        "—",
    image:             undefined,
    privacidad:        "Público",
    descripcion:       "—",
    plantaFavorita:    "—",
    categoriasPlantas: [] as string[],
  };

  return (
    <View style={s.root}>
      <Animated.View style={[s.headerAnimated, { height: headerHeight }]}>
        <View style={s.headerAccentBar} />

        <Animated.View style={[s.headerCompactTitle, { opacity: compactNameOpacity, top: insets.top + 20 }]}>
          <Text style={s.name}>{u.nombre}</Text>
        </Animated.View>

        <Animated.View style={[s.headerAvatarWrapper, { top: avatarTop, width: avatarSize, height: avatarSize }]}>
          <View style={s.avatarShadow} />
          <Animated.Image
            source={{ uri: u.image ?? "https://picsum.photos/seed/user/200" }}
            style={[s.headerAvatar, { width: avatarSize, height: avatarSize }]}
          />
          <View style={s.avatarRachaBadge}>
            <Feather name="zap" size={10} color={colors.textOnPrimary} />
            <Text style={s.avatarRachaBadgeText}>{u.racha ?? 0}</Text>
          </View>
        </Animated.View>

        <Animated.View style={[s.headerExpandedInfo, { opacity: expandedNameOpacity, left: 108, bottom: 16 }]}>
          <Text style={s.name}>{u.nombre}</Text>
          <Text style={s.nickname}>@{u.apodo}</Text>
        </Animated.View>
      </Animated.View>

      <Animated.View style={[s.tabBarAnimated, { top: headerHeight, height: TAB_HEIGHT }]}>
        <InnerTabBar activeTab={activeInnerTab} onTabPress={setActiveInnerTab} />
      </Animated.View>

      <Animated.ScrollView
        contentContainerStyle={[s.content, { paddingTop: contentTop }]}
        scrollEventThrottle={16}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        showsVerticalScrollIndicator={false}
      >
        {activeInnerTab === "profile" ? (
          <ProfileTab
            s={s}
            user={u}
            colors={colors}
            onEditPress={() => router.push("/editProfileRoute")}
          />
        ) : (
          <ActivityTab s={s} colors={colors} />
        )}
      </Animated.ScrollView>
    </View>
  );
}

function ProfileTab({
  s,
  user,
  colors,
  onEditPress,
}: {
  s: ProfilesStyles;
  user: Partial<User>;
  colors: ReturnType<typeof useAppTheme>["colors"];
  onEditPress: () => void;
}) {
  return (
    <>
      <View style={s.statsRow}>
        <View style={s.statCard}>
          <View style={s.statCardShadow} />
          <View style={s.statCardInner}>
            <Text style={s.statNumber}>{user.categoriasPlantas?.length ?? 0}</Text>
            <Text style={s.statLabel}>Plantas</Text>
          </View>
        </View>

        <TouchableOpacity style={s.touchableStatCard} activeOpacity={0.8}>
          <View style={s.statCardShadow} />
          <View style={s.touchableStatCardInner}>
            <Text style={s.statNumberOnPrimary}>{user.cantidadAmigos ?? 0}</Text>
            <Text style={s.touchableStatLabel}>Amigos</Text>
          </View>
        </TouchableOpacity>

        <View style={s.statCard}>
          <View style={s.statCardShadow} />
          <View style={s.statCardInner}>
            <Text style={s.statNumber}>{user.racha ?? 0}</Text>
            <Text style={s.statLabel}>Racha</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity style={s.editProfileButton} onPress={onEditPress} activeOpacity={0.8}>
        <View style={s.editProfileButtonShadow} />
        <View style={s.editProfileButtonInner}>
          <Feather name="edit-2" size={14} color={colors.textOnPrimary} />
          <Text style={s.editProfileButtonText}>Editar perfil</Text>
        </View>
      </TouchableOpacity>

      <View style={s.badgesRow}>
        <View style={[s.badge, s.badgeSecondary]}>
          <Feather name="activity" size={11} color={colors.textOnPrimary} />
          <Text style={s.badgeText}>Activa</Text>
        </View>
        <View style={[s.badge, s.badgeFilled]}>
          <Feather name="unlock" size={11} color={colors.textOnPrimary} />
          <Text style={s.badgeText}>{user.privacidad ?? "Público"}</Text>
        </View>
        <View style={[s.badge, s.badgeOutline]}>
          <Feather name="gift" size={11} color={colors.textOnSurface} />
          <Text style={s.badgeTextOutline}>{user.cumpleanos ?? "—"}</Text>
        </View>
      </View>

      <View style={s.card}>
        <View style={s.cardShadow} />
        <View style={s.cardInner}>
          <Text style={s.cardTitle}>Bio</Text>
          <View style={s.cardDivider} />
          <Text style={s.cardText}>{user.descripcion ?? "—"}</Text>
        </View>
      </View>

      <View style={s.infoRow}>
        <View style={s.infoRowShadow} />
        <View style={s.infoRowInner}>
          <View style={[s.infoRowIconWrap, s.infoRowIconWrapSecondary]}>
            <Feather name="heart" size={18} color={colors.textOnSurface} />
          </View>
          <View style={s.infoRowText}>
            <Text style={s.cardText}>Planta favorita</Text>
            <Text style={s.cardTitle}>{user.plantaFavorita ?? "—"}</Text>
          </View>
        </View>
      </View>

      <View style={s.infoRow}>
        <View style={s.infoRowShadow} />
        <View style={s.infoRowInner}>
          <View style={[s.infoRowIconWrap, s.infoRowIconWrapSpecial]}>
            <Feather name="calendar" size={18} color={colors.textOnSurface} />
          </View>
          <View style={s.infoRowText}>
            <Text style={s.cardText}>Cumpleaños</Text>
            <Text style={s.cardTitle}>{user.cumpleanos ?? "—"}</Text>
          </View>
        </View>
      </View>

      <View style={s.card}>
        <View style={s.cardShadow} />
        <View style={s.cardInner}>
          <Text style={s.cardTitle}>Categorías</Text>
          <View style={s.cardDivider} />
          <View style={s.tagsWrap}>
            {(user.categoriasPlantas ?? []).length > 0 ? (
              (user.categoriasPlantas ?? []).map((cat) => (
                <View key={cat} style={s.tag}>
                  <Text style={s.tagText}>{cat}</Text>
                </View>
              ))
            ) : (
              <Text style={s.cardText}>Sin categorías registradas</Text>
            )}
          </View>
        </View>
      </View>
    </>
  );
}

function ActivityTab({
  s,
  colors,
}: {
  s: ProfilesStyles;
  colors: ReturnType<typeof useAppTheme>["colors"];
}) {
  const activityIcon: Record<ActivityItem["type"], keyof typeof Feather.glyphMap> = {
    watering:  "droplet",
    new_plant: "plus-circle",
    photo:     "camera",
  };

  return (
    <>
      {ACTIVITY_FEED.map((item) => (
        <View key={item.id} style={s.activityItem}>
          <View style={s.activityItemShadow} />
          <View style={s.activityItemInner}>
            {item.image ? (
              <Image source={{ uri: item.image }} style={s.activityThumb} />
            ) : (
              <View style={[
                s.activityIconWrap,
                item.type === "watering"  ? s.activityIconWrapWatering : s.activityIconWrapPlant,
              ]}>
                <Feather
                  name={activityIcon[item.type]}
                  size={20}
                  color={colors.textOnSurface}
                />
              </View>
            )}
            <View style={s.activityTextWrap}>
              <Text numberOfLines={1} style={s.activityTitle}>{item.title}</Text>
              <Text numberOfLines={1} style={s.activitySubtitle}>{item.subtitle}</Text>
            </View>
            <View style={[
              s.activityDot,
              item.type === "watering"  ? s.activityDotWatering :
              item.type === "new_plant" ? s.activityDotPlant    : s.activityDotPhoto,
            ]} />
          </View>
        </View>
      ))}
    </>
  );
}