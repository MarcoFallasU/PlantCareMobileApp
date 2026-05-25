import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Plant, plantService } from "@/api/services/plantService";
import { AppHeader } from "@/components/Appheader";
import { useAppTheme } from "@/theme/designSystem";
import { HomeStyles, MINI_ROTATIONS, useHomeStyles } from "./HomeScreenStyles";

const CURRENT_USER_ID = "user-1";

interface CareReminder {
  plantName: string;
  dueIn: string;
  overdue: boolean;
}

function getDueIn(
  lastWatered: string | null | undefined,
  wateringDays: number | null | undefined
): string | null {
  if (!lastWatered || !wateringDays) return null;
  const last = new Date(lastWatered);
  if (isNaN(last.getTime())) return null;
  const next = new Date(last);
  next.setDate(next.getDate() + wateringDays);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  next.setHours(0, 0, 0, 0);
  const diff = Math.round((next.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  if (diff < 0)   return `Hace ${Math.abs(diff)} día${Math.abs(diff) === 1 ? "" : "s"}`;
  if (diff === 0) return "Hoy";
  if (diff === 1) return "Mañana";
  return `En ${diff} días`;
}

function isOverdue(
  lastWatered: string | null | undefined,
  wateringDays: number | null | undefined
): boolean {
  if (!lastWatered || !wateringDays) return false;
  const last = new Date(lastWatered);
  if (isNaN(last.getTime())) return false;
  const next = new Date(last);
  next.setDate(next.getDate() + wateringDays);
  return next < new Date();
}

export default function HomeScreen() {
  const theme  = useAppTheme();
  const styles = useHomeStyles(theme);
  const router = useRouter();

  const [plants,  setPlants]  = useState<Plant[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPlants = useCallback(async () => {
    try {
      const data = await plantService.getByUser(CURRENT_USER_ID);
      setPlants(data);
    } catch {
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchPlants(); }, [fetchPlants]);

  const reminders: CareReminder[] = useMemo(() => {
    return plants
      .filter((pl) => {
        if (!pl.lastWatered || !pl.wateringDays) return false;
        const last = new Date(pl.lastWatered);
        const next = new Date(last);
        next.setDate(next.getDate() + pl.wateringDays);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        next.setHours(0, 0, 0, 0);
        const diff = Math.round((next.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
        return diff <= 3;
      })
      .slice(0, 5)
      .map((pl) => ({
        plantName: pl.name,
        dueIn:     getDueIn(pl.lastWatered, pl.wateringDays) ?? "",
        overdue:   isOverdue(pl.lastWatered, pl.wateringDays),
      }));
  }, [plants]);

  const recentPlants = useMemo(() => plants.slice(0, 4), [plants]);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <AppHeader
        title="Plant Care App"
        subtitle="Bombardeen Perú"
        action={{
          icon: "camera",
          onPress: () => router.push("/(tabs)/identify"),
        }}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <RemindersSection
          reminders={reminders}
          styles={styles}
          iconColor={theme.colors.textOnPrimary}
        />

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => router.push("/(tabs)/identify")}
        >
          <View style={styles.ctaWrapper}>
            <View style={styles.ctaShadow} />
            <View style={styles.ctaCard}>
              <View style={styles.ctaTape} />
              <View style={styles.ctaIconBox}>
                <Feather name="camera" size={28} color={theme.colors.textOnPrimary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.ctaTitle}>Identificar planta</Text>
                <Text style={styles.ctaSubtitle}>
                  Sacá una foto y aprendé sobre cualquier planta
                </Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>

        <PlantsSection
          plants={recentPlants}
          styles={styles}
          iconColor={theme.colors.textSecondary}
          onAddPress={() => router.push("/(tabs)/plant-list")}
        />
      </ScrollView>
    </View>
  );
}

function RemindersSection({
  reminders,
  styles,
  iconColor,
}: {
  reminders: CareReminder[];
  styles: HomeStyles;
  iconColor: string;
}) {
  return (
    <View>
      <View style={styles.sectionHeader}>
        <View style={styles.sectionTitleRow}>
          <Text style={styles.sectionTitle}>Recordatorios</Text>
          {reminders.length > 0 && (
            <View style={styles.sectionBadge}>
              <Text style={styles.sectionBadgeText}>{reminders.length} próximos</Text>
            </View>
          )}
        </View>
      </View>

      <View style={styles.paperCardWrapper}>
        <View style={styles.paperCardShadow} />
        <View style={[styles.paperCard, styles.paperCardRotated]}>
          {reminders.length > 0 ? (
            reminders.map((reminder, index) => (
              <View
                key={index}
                style={[
                  styles.reminderItem,
                  index < reminders.length - 1 && styles.reminderItemBorder,
                ]}
              >
                <View style={styles.reminderLeft}>
                  <View style={[
                    styles.reminderIconBox,
                    reminder.overdue && styles.reminderIconBoxOverdue,
                  ]}>
                    <Feather name="droplet" size={16} color={iconColor} />
                  </View>
                  <View>
                    <Text style={styles.reminderPlantName}>{reminder.plantName}</Text>
                    <Text style={styles.reminderAction}>Regar</Text>
                  </View>
                </View>
                <View style={[
                  styles.reminderBadge,
                  reminder.overdue && styles.reminderBadgeOverdue,
                ]}>
                  <Text style={styles.reminderBadgeText}>{reminder.dueIn}</Text>
                </View>
              </View>
            ))
          ) : (
            <View style={styles.emptyBox}>
              <Feather name="check-circle" size={28} color={iconColor} />
              <Text style={styles.emptyTitle}>Todo al día</Text>
              <Text style={styles.emptySubtitle}>
                No hay plantas que necesiten riego pronto
              </Text>
            </View>
          )}
        </View>
      </View>
    </View>
  );
}

function PlantsSection({
  plants,
  styles,
  iconColor,
  onAddPress,
}: {
  plants: Plant[];
  styles: HomeStyles;
  iconColor: string;
  onAddPress: () => void;
}) {
  return (
    <View>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Mis Plantas</Text>
        <TouchableOpacity onPress={onAddPress} activeOpacity={0.7}>
          <View style={styles.addButton}>
            <Feather name="plus" size={12} color="#ffffff" />
            <Text style={styles.addButtonText}>Agregar</Text>
          </View>
        </TouchableOpacity>
      </View>

      {plants.length > 0 ? (
        <View style={styles.grid}>
          {plants.map((plant, index) => (
            <PlantMiniCard
              key={plant.id}
              plant={plant}
              index={index}
              styles={styles}
              iconColor={iconColor}
            />
          ))}
        </View>
      ) : (
        <View style={styles.paperCardWrapper}>
          <View style={styles.paperCardShadow} />
          <View style={[styles.paperCard, styles.emptyBox]}>
            <Feather name="wind" size={28} color={iconColor} />
            <Text style={styles.emptyTitle}>Sin plantas aún</Text>
            <Text style={styles.emptySubtitle}>
              Agregá tu primera planta para empezar
            </Text>
          </View>
        </View>
      )}
    </View>
  );
}

function PlantMiniCard({
  plant,
  index,
  styles,
  iconColor,
}: {
  plant: Plant;
  index: number;
  styles: HomeStyles;
  iconColor: string;
}) {
  const rotation = MINI_ROTATIONS[index % MINI_ROTATIONS.length];
  const isAlt    = index % 2 === 1;

  return (
    <View style={styles.plantCardWrapper}>
      <View style={styles.plantCardShadow} />
      <View style={[styles.plantCard, { transform: [{ rotate: `${rotation}deg` }] }]}>
        <Image
          source={{ uri: plant.image ?? "https://picsum.photos/seed/plant/200" }}
          style={styles.plantImage}
        />
        <View style={[styles.plantCardBody, isAlt && styles.plantCardBodyAlt]}>
          <Text style={styles.plantName} numberOfLines={1}>
            {plant.name}
          </Text>
          {plant.species ? (
            <Text style={styles.plantSpecies} numberOfLines={1}>
              {plant.species}
            </Text>
          ) : null}
          <View style={styles.plantDivider} />
          <View style={styles.plantFooter}>
            <Feather name="droplet" size={11} color={iconColor} />
            <Text style={styles.plantLastWatered}>{plant.lastWatered ?? "—"}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}