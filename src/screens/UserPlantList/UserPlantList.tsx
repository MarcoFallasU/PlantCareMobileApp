import React from "react";
import {
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { usePlantListStyles } from "./UserPlantListStyles";

type Plant = {
  id: string;
  name: string;
  species: string;
  category: string;
  wateringDays: number;
  lastWatered: string;
  health: "great" | "okay" | "needs-attention";
  image: string;
};

const PLANTS: Plant[] = [
  {
    id: "1",
    name: "Monstruita",
    species: "Monstera deliciosa",
    category: "Tropical",
    wateringDays: 3,
    lastWatered: "2025-06-10",
    health: "great",
    image: "https://picsum.photos/seed/monstera/200",
  },
  {
    id: "2",
    name: "Gordita",
    species: "Echeveria elegans",
    category: "Suculenta",
    wateringDays: 14,
    lastWatered: "2025-06-05",
    health: "okay",
    image: "https://picsum.photos/seed/echeveria/200",
  },
  {
    id: "3",
    name: "Albahaca",
    species: "Ocimum basilicum",
    category: "Aromática",
    wateringDays: 2,
    lastWatered: "2025-06-08",
    health: "needs-attention",
    image: "https://picsum.photos/seed/basil/200",
  },
];

const HEALTH_LABELS: Record<Plant["health"], string> = {
  "great":           "✓ Saludable",
  "okay":            "~ Estable",
  "needs-attention": "! Necesita atención",
};

export default function PlantList() {
  const styles = usePlantListStyles();

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mis Plantas</Text>
        <Text style={styles.headerSubtitle}>{PLANTS.length} plantas registradas</Text>
      </View>

      {PLANTS.map((plant) => (
        <TouchableOpacity
          key={plant.id}
          style={styles.card}
          activeOpacity={0.85}
          accessibilityRole="button"
          accessibilityLabel={`Ver detalles de ${plant.name}`}
        >
          <Image source={{ uri: plant.image }} style={styles.plantImage} />

          <View style={styles.cardBody}>
            <View style={styles.cardTop}>
              <Text style={styles.plantName}>{plant.name}</Text>
              <View style={[styles.healthBadge, styles[`health_${plant.health}`]]}>
                <Text style={styles.healthText}>{HEALTH_LABELS[plant.health]}</Text>
              </View>
            </View>

            <Text style={styles.plantSpecies}>{plant.species}</Text>

            <View style={styles.cardMeta}>
              <View style={styles.metaItem}>
                <Text style={styles.metaLabel}>Categoría</Text>
                <Text style={styles.metaValue}>{plant.category}</Text>
              </View>
              <View style={styles.metaDivider} />
              <View style={styles.metaItem}>
                <Text style={styles.metaLabel}>Riego cada</Text>
                <Text style={styles.metaValue}>{plant.wateringDays} días</Text>
              </View>
              <View style={styles.metaDivider} />
              <View style={styles.metaItem}>
                <Text style={styles.metaLabel}>Último riego</Text>
                <Text style={styles.metaValue}>{plant.lastWatered}</Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}