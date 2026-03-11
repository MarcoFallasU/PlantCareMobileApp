import { BlurView } from "expo-blur";
import { useRouter } from "expo-router";
import React, { useRef } from "react";
import { Animated, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useProfilesStyles } from "./UserProfileStyles";

export default function UserProfile() {
  const styles = useProfilesStyles();
  const router = useRouter();
  const insets = useSafeAreaInsets()
  const HEADER_MAX = 110 + insets.top;
  const HEADER_MIN = 80 + insets.top;
  const SCROLL_DISTANCE = 120;

  const scrollY = useRef(new Animated.Value(0)).current;

  const headerHeight = scrollY.interpolate({
    inputRange: [0, SCROLL_DISTANCE],
    outputRange: [HEADER_MAX, HEADER_MIN],
    extrapolate: "clamp",
  });

  const headerMarginH = scrollY.interpolate({
    inputRange: [0, SCROLL_DISTANCE],
    outputRange: [0, 16],
    extrapolate: "clamp",
  });

  const headerRadius = scrollY.interpolate({
    inputRange: [0, SCROLL_DISTANCE],
    outputRange: [0, 40],
    extrapolate: "clamp",
  });
  const headerTop = scrollY.interpolate({
    inputRange: [0, SCROLL_DISTANCE],
    outputRange: [0, 12],
    extrapolate: "clamp",
  });

  const user = {
    nombre: "name",
    apodo: "UserName",
    cantidadPlantas: 27,
    categoriasPlantas: ["Suculentas", "Aromáticas", "Tropicales"],
    racha: 12,
    cumpleanos: "2009-08-14",
    image: "https://picsum.photos/200",
    cantidadAmigos: 83,
    privacidad: "Público",
    descripcion: "Me gustan las plantas chavales",
    plantaFavorita: "Monstera deliciosa",
  };

  return (
    <View style={styles.scroll}>

      <Animated.View style={{
        position: "absolute",
        top: headerTop,
        left: headerMarginH,
        right: headerMarginH,
        height: headerHeight,
        borderRadius: headerRadius,
        zIndex: 10,
        overflow: "hidden",
      }}>
        <BlurView
          intensity={60}
          tint="dark"
          experimentalBlurMethod="dimezisBlurView"
          style={[styles.headerInner, { paddingTop: 10 }]}

        >
          <Animated.Image
            source={{ uri: user.image }}
            style={styles.avatar}
          />
          <View style={{ justifyContent: "center", flex: 1, paddingTop: 20 }}>
            <Text style={styles.name}>{user.nombre}</Text>
            <Text style={styles.nickname}>@{user.apodo}</Text>
            <View style={styles.badgesRow}>
              <View style={styles.badgeGreen}>
                <Text style={styles.badgeText}>Racha: {user.racha} días</Text>
              </View>
              <View style={[styles.badge, user.privacidad === "Público" ? styles.badgeOrange : styles.badgePlum]}>
                <Text style={styles.badgeText}>{user.privacidad}</Text>
              </View>
            </View>
          </View>
        </BlurView>
      </Animated.View>

      <Animated.ScrollView
        contentContainerStyle={[styles.content, { paddingTop: HEADER_MAX + 16 }]}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
      >
        <View style={styles.statsRow}>
          <TouchableOpacity
            onPress={() => router.push("/plant-list")}
            activeOpacity={0.75}
            accessibilityRole="button"
            accessibilityLabel={`Ver mis ${user.cantidadPlantas} plantas`}
            style={{ flex: 1, overflow: "hidden" }}
          >
            <View style={styles.touchableStatCard}>
              <Text style={styles.statNumber}>{user.cantidadPlantas}</Text>
              <Text style={styles.touchableStatLabel}>Plantas</Text>
            </View>
          </TouchableOpacity>

          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{user.cantidadAmigos}</Text>
            <Text style={styles.statLabel}>Amigos</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Descripción</Text>
          <Text style={styles.cardText}>{user.descripcion}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Planta favorita</Text>
          <Text style={styles.cardText}>{user.plantaFavorita}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Cumpleaños</Text>
          <Text style={styles.cardText}>{user.cumpleanos}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Categorías de plantas</Text>
          <View style={styles.tagsWrap}>
            {user.categoriasPlantas.map((cat) => (
              <View key={cat} style={styles.tag}>
                <Text style={styles.tagText}>{cat}</Text>
              </View>
            ))}
          </View>
        </View>
        <View style={{ paddingTop: 800000 }}>
          <Text>Space at the bottom</Text>
        </View>
      </Animated.ScrollView>
    </View>
  );
}