import { Feather } from "@expo/vector-icons";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { Plant, plantService } from "@/api/services/plantService";
import { CollectionStats } from "@/components/CollectionStats";
import { PlantCard } from "@/components/PlantCard";
import { EditPlantFormValues } from "@/schemas/editPlantSchema";
import { EditPlantModal, PlantData } from "@/screens/userProfile/EditPlantModal";
import { useAppTheme } from "@/theme/designSystem";
import { usePlantListStyles } from "./UserPlantListStyles";

const CURRENT_USER_ID = "user-1";

export default function PlantList() {
  const theme = useAppTheme();
  const styles = usePlantListStyles(theme);
  const { colors } = theme;

  const [plants, setPlants] = useState<Plant[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todas");

  const [editingPlant, setEditingPlant] = useState<PlantData | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const fetchPlants = useCallback(async () => {
    try {
      setError(null);
      const data = await plantService.getByUser(CURRENT_USER_ID);
      setPlants(data);
    } catch {
      setError("No se pudieron cargar las plantas. Verificá tu conexión.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchPlants();
  }, [fetchPlants]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(plants.map((p) => p.category).filter(Boolean)));
    return ["Todas", ...unique] as string[];
  }, [plants]);

  const filteredPlants = useMemo(() => {
    return plants.filter((plant) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        plant.name.toLowerCase().includes(q) ||
        (plant.species ?? "").toLowerCase().includes(q);
      const matchesCategory =
        selectedCategory === "Todas" || plant.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [plants, searchQuery, selectedCategory]);

  const stats = useMemo(() => ({
    total: plants.length,
    categories: new Set(plants.map((p) => p.category).filter(Boolean)).size,
    healthy: plants.filter((p) => p.health === "great").length,
  }), [plants]);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchPlants();
  };

  const handleEdit = (plant: Plant) => {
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
    setPlants((prev) => prev.filter((p) => p.id !== plant.id));
    try {
      await plantService.delete(plant.id);
    } catch {
      fetchPlants();
    }
  };

  const handleSave = async (id: string, values: EditPlantFormValues) => {
    // Guardar snapshot del estado anterior por si hay que revertir.
    const previous = plants.find((p) => p.id === id);

    // Optimistic update: la lista se actualiza de inmediato, sin esperar al servidor.
    // El usuario ve el cambio al instante y el modal muestra "Sincronizando...".
    setPlants((prev) =>
      prev.map((pl) =>
        pl.id === id
          ? {
              ...pl,
              name: values.name,
              species: values.species,
              category: values.category,
              wateringDays: Number(values.wateringDays),
            }
          : pl
      )
    );

    try {
      await plantService.update(id, {
        name: values.name,
        species: values.species,
        category: values.category,
        wateringDays: Number(values.wateringDays),
      });
      // Éxito: no es necesario hacer nada, el estado local ya está correcto.
    } catch (err) {
      // Revertir el optimistic update si el servidor falló.
      if (previous) {
        setPlants((prev) =>
          prev.map((pl) => (pl.id === id ? previous : pl))
        );
      }
      // Re-lanzar para que el modal pueda mostrar el toast de error.
      throw err;
    }
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity onPress={fetchPlants}>
          <Text style={styles.retryText}>Reintentar</Text>
        </TouchableOpacity>
      </View>
    );
  }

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
        <View style={styles.searchWrapper}>
          <Feather name="search" size={16} color={colors.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar plantas..."
            placeholderTextColor={colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearchQuery("")}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Feather name="x" size={16} color={colors.textSecondary} />
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.filterRow}>
          <Feather name="filter" size={14} color={colors.textSecondary} />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.filterScroll}
            contentContainerStyle={styles.filterScrollContent}
          >
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.filterChip,
                  selectedCategory === cat && styles.filterChipActive,
                ]}
                onPress={() => setSelectedCategory(cat)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    selectedCategory === cat && styles.filterChipTextActive,
                  ]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {filteredPlants.length > 0 ? (
          <View style={styles.grid}>
            {filteredPlants.map((plant, index) => (
              <PlantCard
                key={plant.id}
                plant={plant}
                index={index}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </View>
        ) : (
          <View style={styles.emptyWrapper}>
            <View style={styles.emptyShadow} />
            <View style={styles.emptyCard}>
              <View style={styles.emptyIconBox}>
                <Feather name="search" size={24} color={colors.textSecondary} />
              </View>
              <Text style={styles.emptyTitle}>Sin resultados</Text>
              <Text style={styles.emptySubtitle}>
                Probá con otro nombre o categoría
              </Text>
            </View>
          </View>
        )}

        <CollectionStats
          stats={[
            { value: stats.total,      label: "Total plantas", color: colors.primary        },
            { value: stats.categories, label: "Categorías",    color: colors.secondary      },
            { value: stats.healthy,    label: "Saludables",    color: colors.accent         },
          ]}
        />
      </ScrollView>

      <EditPlantModal
        visible={modalVisible}
        plant={editingPlant}
        onClose={() => setModalVisible(false)}
        onSave={handleSave}
      />
    </>
  );
}