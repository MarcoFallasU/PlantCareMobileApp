import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Modal,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

import { Plant, plantService } from "@/api/services/plantService";
import { EditPlantFormValues } from "@/schemas/editPlantSchema";
import { EditPlantModal, PlantData } from "@/screens/userProfile/EditPlantModal";
import { useAppTheme } from "@/theme/designSystem";
import { usePlantListStyles } from "./UserPlantListStyles";

// ─── Constantes ───────────────────────────────────────────────────────────────

const CURRENT_USER_ID = "user-1";

const HEALTH_LABELS: Record<string, string> = {
  great: "✓ Saludable",
  okay: "~ Estable",
  "needs-attention": "! Necesita atención",
};

// ─── Tipos ────────────────────────────────────────────────────────────────────

interface MenuPosition {
  top: number;
  right: number;
}

// ─── Componente principal ─────────────────────────────────────────────────────

export default function PlantList() {
  const styles = usePlantListStyles();
  const { colors, typography, spacing, radius, mode } = useAppTheme();
  const isDark = mode === "dark";

  const [plants, setPlants] = useState<Plant[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Dropdown como Modal
  const [menuPlant, setMenuPlant] = useState<Plant | null>(null);
  const [menuPosition, setMenuPosition] = useState<MenuPosition>({ top: 0, right: 0 });

  // Modal de edición
  const [editingPlant, setEditingPlant] = useState<PlantData | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  // ── Carga de datos ────────────────────────────────────────────────────────

  const fetchPlants = useCallback(async () => {
    try {
      setError(null);
      const data = await plantService.getByUser(CURRENT_USER_ID);
      setPlants(data);
    } catch (e) {
      setError("No se pudieron cargar las plantas. Verificá tu conexión.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchPlants();
  }, [fetchPlants]);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchPlants();
  };

  // ── Handlers ──────────────────────────────────────────────────────────────

  const handleMenuToggle = (plant: Plant, ref: View | null) => {
    if (!ref) return;
    ref.measure((_x, _y, width, height, pageX, pageY) => {
      setMenuPosition({
        top: pageY + height + 4,
        right: window.innerWidth - pageX - width,
      });
      setMenuPlant(plant);
    });
  };

  const handleCloseMenu = () => setMenuPlant(null);

  const handleEdit = (plant: Plant) => {
    handleCloseMenu();
    setEditingPlant({
      id: plant.id,
      name: plant.name,
      species: plant.species ?? "",
      category: plant.category ?? "",
      wateringDays: plant.wateringDays ?? 1,
    });
    setModalVisible(true);
  };

  const handleDelete = async (plant: Plant) => {
    handleCloseMenu();
    setPlants((prev) => prev.filter((p) => p.id !== plant.id));
    try {
      await plantService.delete(plant.id);
    } catch {
      fetchPlants();
    }
  };

  const handleSave = async (id: string, values: EditPlantFormValues) => {
    await plantService.update(id, {
      name: values.name,
      species: values.species,
      category: values.category,
      wateringDays: Number(values.wateringDays),
    });
    setPlants((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              name: values.name,
              species: values.species,
              category: values.category,
              wateringDays: Number(values.wateringDays),
            }
          : p
      )
    );
  };

  // ── Estilos ───────────────────────────────────────────────────────────────

  const d = StyleSheet.create({
    menuTrigger: {
      width: 32,
      height: 32,
      borderRadius: radius.full,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: isDark ? colors.primary + "18" : colors.primary + "10",
    },
    menuTriggerText: {
      fontSize: 16,
      color: colors.textSecondary,
      fontWeight: typography.weightBold,
      letterSpacing: 1,
    },
    menuOverlay: {
      flex: 1,
      backgroundColor: "transparent",
    },
    dropdown: {
      position: "absolute",
      backgroundColor: isDark ? colors.surface : "#FFFFFF",
      borderRadius: radius.lg,
      borderWidth: 1,
      borderColor: isDark ? colors.primary + "50" : colors.primary + "25",
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: isDark ? 0.6 : 0.25,
      shadowRadius: 16,
      elevation: 20,
      minWidth: 140,
      overflow: "hidden",
    },
    dropdownItem: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.sm,
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.md,
    },
    dropdownItemDelete: {
      borderTopWidth: 0.5,
      borderTopColor: isDark ? colors.primary + "20" : colors.primary + "12",
    },
    dropdownIcon: { fontSize: 14 },
    dropdownText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      fontWeight: typography.weightMedium,
      color: colors.textPrimary,
    },
    dropdownTextDelete: { color: colors.error },
    centered: { flex: 1, alignItems: "center", justifyContent: "center", padding: 32 },
    errorText: { color: colors.error, textAlign: "center", marginBottom: 12 },
    retryText: { color: colors.primary, fontWeight: typography.weightBold },
  });

  // ── Loading / Error ───────────────────────────────────────────────────────

  if (loading) {
    return (
      <View style={d.centered}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={d.centered}>
        <Text style={d.errorText}>{error}</Text>
        <TouchableOpacity onPress={fetchPlants}>
          <Text style={d.retryText}>Reintentar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={[colors.primary]}
          />
        }
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Mis Plantas</Text>
          <Text style={styles.headerSubtitle}>
            {plants.length} plantas registradas
          </Text>
        </View>

        {plants.map((plant) => (
          <PlantCard
            key={plant.id}
            plant={plant}
            styles={styles}
            d={d}
            onMenuToggle={handleMenuToggle}
          />
        ))}
      </ScrollView>

      {/* Dropdown como Modal — siempre por encima de todo */}
      <Modal
        visible={!!menuPlant}
        transparent
        animationType="fade"
        onRequestClose={handleCloseMenu}
      >
        <TouchableWithoutFeedback onPress={handleCloseMenu}>
          <View style={d.menuOverlay}>
            {menuPlant && (
              <View style={[d.dropdown, { top: menuPosition.top, right: menuPosition.right }]}>
                <TouchableOpacity
                  style={d.dropdownItem}
                  onPress={() => handleEdit(menuPlant)}
                  activeOpacity={0.7}
                >
                  <Text style={d.dropdownIcon}>✏️</Text>
                  <Text style={d.dropdownText}>Editar</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[d.dropdownItem, d.dropdownItemDelete]}
                  onPress={() => handleDelete(menuPlant)}
                  activeOpacity={0.7}
                >
                  <Text style={d.dropdownIcon}>🗑️</Text>
                  <Text style={[d.dropdownText, d.dropdownTextDelete]}>Eliminar</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </TouchableWithoutFeedback>
      </Modal>

      {/* Modal de edición */}
      <EditPlantModal
        visible={modalVisible}
        plant={editingPlant}
        onClose={() => setModalVisible(false)}
        onSave={handleSave}
      />
    </>
  );
}

// ─── PlantCard — separado para tener un ref por tarjeta ──────────────────────

function PlantCard({
  plant,
  styles,
  d,
  onMenuToggle,
}: {
  plant: Plant;
  styles: ReturnType<typeof usePlantListStyles>;
  d: any;
  onMenuToggle: (plant: Plant, ref: View | null) => void;
}) {
  const triggerRef = useRef<View>(null);

  return (
    <View style={styles.card}>
      <Image
        source={{ uri: plant.image ?? "https://picsum.photos/seed/plant/200" }}
        style={styles.plantImage}
      />

      <View style={styles.cardBody}>
        <View style={styles.cardTop}>
          <Text style={styles.plantName}>{plant.name}</Text>

          <TouchableOpacity
            ref={triggerRef}
            style={d.menuTrigger}
            onPress={() => onMenuToggle(plant, triggerRef.current)}
            activeOpacity={0.7}
          >
            <Text style={d.menuTriggerText}>•••</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.healthBadge, styles[`health_${plant.health ?? "okay"}`]]}>
          <Text style={styles.healthText}>
            {HEALTH_LABELS[plant.health ?? "okay"]}
          </Text>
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
            <Text style={styles.metaValue}>{plant.lastWatered ?? "—"}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}