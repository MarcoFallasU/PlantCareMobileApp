import React from "react";
import { View, Text, ScrollView, Image } from "react-native";
import styles from "./UserProfileStyles";

export default function UserProfile() {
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
    descripcion: "Amante de las plantas 🌿. Colecciono suculentas y aprendo cada día.",
    plantaFavorita: "Monstera deliciosa",
  };

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Image source={{ uri: user.image }} style={styles.avatar} />
        <View style={styles.headerText}>
          <Text style={styles.name}>{user.nombre}</Text>
          <Text style={styles.nickname}>@{user.apodo}</Text>

          <View style={styles.badgesRow}>
            <View style={styles.badgeGreen}>
              <Text style={styles.badgeText}>Racha: {user.racha} días</Text>
            </View>
            <View
              style={[
                styles.badge,
                user.privacidad === "Público" ? styles.badgeOrange : styles.badgePlum,
              ]}
            >
              <Text style={styles.badgeText}>{user.privacidad}</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{user.cantidadPlantas}</Text>
          <Text style={styles.statLabel}>Plantas</Text>
        </View>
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
    </ScrollView>
  );
}