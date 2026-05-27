import { Feather } from "@expo/vector-icons";

import React, { useState } from "react";

import {
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Plant } from "@/api/services/plantService";
import { useStreak } from "@/hooks/UseStreak";
import { useToast } from "@/hooks/useToast";
import { useAppTheme } from "@/theme/designSystem";

const SW = { x: 4, y: 4 };
const ROTATIONS = [-0.8, 1.2, -1.5, 0.6] as const;



interface JournalEntry {
  id: number;
  date: string;
  note: string;
  type: "water" | "note";
}

interface PlantDetailModalProps {
  visible: boolean;
  plant: Plant | null;
  onClose: () => void;
  onEditPress: (plant: Plant) => void;
  onDelete: (plant: Plant) => void;
}

export function PlantDetailModal({
  visible,
  plant,
  onClose,
  onEditPress,
  onDelete,
}: PlantDetailModalProps) {

  const theme = useAppTheme();
  const insets = useSafeAreaInsets();
  const { colors, typography, spacing } = theme;
  const { toast, showToast, hideToast } = useToast();

  const [showAddNote, setShowAddNote] = useState(false);
  const [newNote, setNewNote] = useState("");
  const [journal, setJournal] = useState<JournalEntry[]>([
    { id: 1, type: "water", date: "Hace 2 días", note: "Regué y roció las hojas" },
    { id: 2, type: "note", date: "Hace 5 días", note: "Nueva hoja empezando a abrirse" },
    { id: 3, type: "water", date: "Hace 10 días", note: "Riego abundante" },
  ]);


  const handleAddNote = () => {
    if (!newNote.trim()) return;
    setJournal((prev) => [
      { id: Date.now(), type: "note", date: "Ahora", note: newNote.trim() },
      ...prev,
    ]);
    setNewNote("");
    setShowAddNote(false);
  };

  const { waterPlant } = useStreak();

  const handleWater = async () => {
    const { incremented } = await waterPlant();
    console.log("asdasd")
    console.log(incremented);
    setJournal((prev) =>[
    { id: Date.now(), type: "water", date: "Ahora", note: "Regué la planta" },
    ...prev,
  ]);
    console.log(incremented);
    if (incremented) showToast("success", "¡Racha incrementada!");
    else{ showToast("error", "Planta regada, pero la racha no se incrementó.");
      console.log("Planta regada, pero la racha no se incrementó.");
    }
  };

  const CARE_NOTES = [
    "Regar cuando la tierra esté seca al tacto",
    "Luz indirecta brillante",
    "Abono mensual en primavera y verano",
  ];

  const s = StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.65)",
      justifyContent: "flex-end",
    },
    sheet: {
      backgroundColor: colors.background,
      borderTopWidth: 2,
      borderLeftWidth: 2,
      borderRightWidth: 2,
      borderColor: colors.textPrimary,
      maxHeight: "94%",
      paddingBottom: insets.bottom + spacing.lg,
    },

    heroWrapper: {
      position: "relative",
    },
    heroImage: {
      width: "100%",
      height: 220,
      backgroundColor: colors.container,
    },
    heroOverlay: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      height: 100,
      backgroundColor: colors.background,
      opacity: 0.55,
    },
    heroContent: {
      position: "absolute",
      bottom: spacing.lg,
      left: spacing.lg,
      right: 56 + spacing.lg,
    },
    heroName: {
      fontFamily: typography.fontFamilyDisplay,
      fontSize: typography.titleMd,
      color: colors.textOnSurface,
      letterSpacing: 0.5,
    },
    heroSpecies: {
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      color: colors.textSecondary,
      marginTop: 2,
    },
    closeBtn: {
      position: "absolute",
      top: spacing.md,
      left: spacing.md,
      width: 40,
      height: 40,
      backgroundColor: colors.surface,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      alignItems: "center",
      justifyContent: "center",
    },
    editBtn: {
      position: "absolute",
      top: spacing.md,
      right: spacing.md,
      width: 40,
      height: 40,
      backgroundColor: colors.accent,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      alignItems: "center",
      justifyContent: "center",
    },

    infoCardWrapper: {
      marginHorizontal: spacing.lg,
      marginTop: spacing.lg,
      marginBottom: SW.y,
    },
    infoCardShadow: {
      position: "absolute",
      top: SW.y,
      left: SW.x,
      right: -SW.x,
      bottom: -SW.y,
      backgroundColor: colors.textPrimary,
      opacity: 0.2,
    },
    infoCard: {
      backgroundColor: colors.surface,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      padding: spacing.lg,
      transform: [{ rotate: "0.5deg" }],
    },
    infoTopRow: {
      flexDirection: "row",
      alignItems: "flex-start",
      justifyContent: "flex-end",
      marginBottom: spacing.md,
    },
    locationBadgeWrapper: {
      marginBottom: SW.y / 2,
    },
    locationBadgeShadow: {
      position: "absolute",
      top: SW.y / 2,
      left: SW.x / 2,
      right: -SW.x / 2,
      bottom: -SW.y / 2,
      backgroundColor: colors.textPrimary,
      opacity: 0.2,
    },
    locationBadge: {
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
      backgroundColor: colors.secondary,
      borderWidth: 2,
      borderColor: colors.textPrimary,
    },
    locationBadgeText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightBold,
      color: colors.textOnSurface,
    },
    statsDivider: {
      borderTopWidth: 1,
      borderStyle: "dashed",
      borderColor: colors.textPrimary,
      opacity: 0.2,
      marginBottom: spacing.md,
    },
    statsGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: spacing.md,
    },
    statItem: {
      width: "46%",
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.sm,
    },
    statText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      color: colors.textSecondary,
    },

    actionsRow: {
      flexDirection: "row",
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      gap: spacing.md,
    },
    actionBtn: {
      flex: 1,
      marginBottom: SW.y,
    },
    actionBtnShadow: {
      position: "absolute",
      top: SW.y,
      left: SW.x,
      right: -SW.x,
      bottom: -SW.y,
      backgroundColor: colors.textPrimary,
      opacity: 0.2,
    },
    actionBtnInner: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: spacing.xs,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      paddingVertical: spacing.sm + 2,
      backgroundColor: colors.accent,
    },
    actionBtnInnerSecondary: {
      backgroundColor: colors.secondary,
    },
    actionBtnText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      fontWeight: typography.weightBold,
      color: colors.textOnSurface,
    },

    scrollContent: {
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.sm,
      paddingBottom: spacing.xl,
      gap: spacing.xl,
    },

    sectionTitle: {
      fontFamily: typography.fontFamilyDisplay,
      fontSize: typography.titleSm,
      color: colors.textPrimary,
      letterSpacing: 0.5,
      marginBottom: spacing.md,
    },
    sectionHeader: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: spacing.md,
    },

    careNotesWrapper: {
      marginBottom: SW.y,
    },
    careNotesShadow: {
      position: "absolute",
      top: SW.y,
      left: SW.x,
      right: -SW.x,
      bottom: -SW.y,
      backgroundColor: colors.textPrimary,
      opacity: 0.15,
    },
    careNotesCard: {
      backgroundColor: colors.surface,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      padding: spacing.lg,
      gap: spacing.sm,
      transform: [{ rotate: "1.5deg" }],
    },
    careNoteItem: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: spacing.sm,
    },
    careNoteDash: {
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      fontWeight: typography.weightBold,
      color: colors.primary,
    },
    careNoteText: {
      flex: 1,
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      color: colors.textPrimary,
      lineHeight: typography.bodyMd * 1.5,
    },

    addNoteBtn: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.xs,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      backgroundColor: colors.accent,
    },
    addNoteBtnText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightBold,
      color: colors.textOnSurface,
    },

    addNoteCardWrapper: {
      marginBottom: spacing.md + SW.y,
    },
    addNoteCardShadow: {
      position: "absolute",
      top: SW.y,
      left: SW.x,
      right: -SW.x,
      bottom: -SW.y,
      backgroundColor: colors.textPrimary,
      opacity: 0.15,
    },
    addNoteCard: {
      backgroundColor: colors.surface,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      padding: spacing.md,
      gap: spacing.md,
      transform: [{ rotate: "1deg" }],
    },
    noteInput: {
      height: 80,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      backgroundColor: colors.container,
      padding: spacing.md,
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      color: colors.textPrimary,
      textAlignVertical: "top",
    },
    noteActions: {
      flexDirection: "row",
      gap: spacing.sm,
    },
    noteSaveBtn: {
      flex: 1,
      paddingVertical: spacing.sm,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      backgroundColor: colors.primary,
      alignItems: "center",
    },
    noteSaveBtnText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightBold,
      color: colors.textOnPrimary,
    },
    noteCancelBtn: {
      flex: 1,
      paddingVertical: spacing.sm,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      backgroundColor: colors.surface,
      alignItems: "center",
    },
    noteCancelBtnText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      fontWeight: typography.weightBold,
      color: colors.textPrimary,
    },

    journalEntryWrapper: {
      marginBottom: SW.y,
    },
    journalEntryShadow: {
      position: "absolute",
      top: SW.y,
      left: SW.x,
      right: -SW.x,
      bottom: -SW.y,
      backgroundColor: colors.textPrimary,
      opacity: 0.12,
    },
    journalEntryCard: {
      flexDirection: "row",
      alignItems: "flex-start",
      backgroundColor: colors.surface,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      padding: spacing.md,
      gap: spacing.md,
    },
    journalEntryIcon: {
      width: 36,
      height: 36,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    },
    journalEntryIconWater: {
      backgroundColor: colors.accent + "30",
    },
    journalEntryIconNote: {
      backgroundColor: colors.secondary + "30",
    },
    journalEntryText: {
      flex: 1,
    },
    journalEntryNote: {
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      color: colors.textPrimary,
    },
    journalEntryDate: {
      fontFamily: typography.fontFamily,
      fontSize: typography.caption,
      color: colors.textSecondary,
      marginTop: 4,
    },

    deleteWrapper: {
      marginBottom: SW.y,
    },
    deleteShadow: {
      position: "absolute",
      top: SW.y,
      left: SW.x,
      right: -SW.x,
      bottom: -SW.y,
      backgroundColor: colors.textPrimary,
      opacity: 0.2,
    },
    deleteBtn: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: spacing.sm,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      paddingVertical: spacing.md,
      backgroundColor: colors.surface,
    },
    deleteBtnText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      fontWeight: typography.weightBold,
      color: colors.error,
    },
  });

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <TouchableWithoutFeedback onPress={onClose}>
          <View style={s.overlay}>
            <TouchableWithoutFeedback>
              <View style={s.sheet}>
                <ScrollView
                  showsVerticalScrollIndicator={false}
                  keyboardShouldPersistTaps="handled"
                >
                  <View style={s.heroWrapper}>
                    <Image
                      source={{ uri: plant?.image ?? "https://picsum.photos/seed/plant/400/300" }}
                      style={s.heroImage}
                      resizeMode="cover"
                    />
                    <View style={s.heroOverlay} />
                    <View style={s.heroContent}>
                      <Text style={s.heroName}>{plant?.name ?? ""}</Text>
                      {plant?.species ? (
                        <Text style={s.heroSpecies}>{plant.species}</Text>
                      ) : null}
                    </View>
                    <TouchableOpacity
                      style={s.closeBtn}
                      onPress={onClose}
                      activeOpacity={0.8}
                    >
                      <Feather name="arrow-left" size={20} color={colors.textPrimary} />
                    </TouchableOpacity>
                    {plant ? (
                      <TouchableOpacity
                        style={s.editBtn}
                        onPress={() => { onClose(); onEditPress(plant); }}
                        activeOpacity={0.8}
                      >
                        <Feather name="edit-2" size={18} color={colors.textOnSurface} />
                      </TouchableOpacity>
                    ) : null}
                  </View>

                  <View style={s.infoCardWrapper}>
                    <View style={s.infoCardShadow} />
                    <View style={s.infoCard}>
                      {plant?.category ? (
                        <View style={s.infoTopRow}>
                          <View style={s.locationBadgeWrapper}>
                            <View style={s.locationBadgeShadow} />
                            <View style={s.locationBadge}>
                              <Text style={s.locationBadgeText}>{plant.category}</Text>
                            </View>
                          </View>
                        </View>
                      ) : null}
                      <View style={s.statsDivider} />
                      <View style={s.statsGrid}>
                        {plant?.lastWatered ? (
                          <View style={s.statItem}>
                            <Feather name="droplet" size={14} color={colors.accent} />
                            <Text style={s.statText}>{plant.lastWatered}</Text>
                          </View>
                        ) : null}
                        {plant?.wateringDays ? (
                          <View style={s.statItem}>
                            <Feather name="wind" size={14} color={colors.textSecondary} />
                            <Text style={s.statText}>Cada {plant.wateringDays} días</Text>
                          </View>
                        ) : null}
                        <View style={s.statItem}>
                          <Feather name="sun" size={14} color={colors.primary} />
                          <Text style={s.statText}>Luz media</Text>
                        </View>
                        <View style={s.statItem}>
                          <Feather name="calendar" size={14} color={colors.textSecondary} />
                          <Text style={s.statText}>
                            {plant?.health === "great"
                              ? "Saludable"
                              : plant?.health === "needs-attention"
                                ? "Necesita atención"
                                : "Estable"}
                          </Text>
                        </View>
                      </View>
                    </View>
                  </View>

                  <View style={s.actionsRow}>
                    <View style={s.actionBtn}>
                      <View style={s.actionBtnShadow} />
                      <TouchableOpacity
                        style={s.actionBtnInner}
                        onPress={handleWater}
                        activeOpacity={0.8}
                      >
                        <Feather name="droplet" size={16} color={colors.textOnSurface} />
                        <Text style={s.actionBtnText}>Regar</Text>
                      </TouchableOpacity>
                    </View>
                  </View>

                  <View style={s.scrollContent}>
                    <View>
                      <Text style={s.sectionTitle}>Notas de cuidado</Text>
                      <View style={s.careNotesWrapper}>
                        <View style={s.careNotesShadow} />
                        <View style={s.careNotesCard}>
                          {CARE_NOTES.map((note, i) => (
                            <View key={i} style={s.careNoteItem}>
                              <Text style={s.careNoteDash}>—</Text>
                              <Text style={s.careNoteText}>{note}</Text>
                            </View>
                          ))}
                        </View>
                      </View>
                    </View>

                    <View>
                      <View style={s.sectionHeader}>
                        <Text style={s.sectionTitle}>Diario de cuidados</Text>
                        <TouchableOpacity
                          style={s.addNoteBtn}
                          onPress={() => setShowAddNote((v) => !v)}
                          activeOpacity={0.8}
                        >
                          <Feather name="plus" size={12} color={colors.textOnSurface} />
                          <Text style={s.addNoteBtnText}>Agregar nota</Text>
                        </TouchableOpacity>
                      </View>

                      {showAddNote && (
                        <View style={s.addNoteCardWrapper}>
                          <View style={s.addNoteCardShadow} />
                          <View style={s.addNoteCard}>
                            <TextInput
                              style={s.noteInput}
                              value={newNote}
                              onChangeText={setNewNote}
                              placeholder="¿Qué hiciste hoy?"
                              placeholderTextColor={colors.textSecondary}
                              multiline
                            />
                            <View style={s.noteActions}>
                              <TouchableOpacity
                                style={s.noteSaveBtn}
                                onPress={handleAddNote}
                                activeOpacity={0.8}
                              >
                                <Text style={s.noteSaveBtnText}>Guardar nota</Text>
                              </TouchableOpacity>
                              <TouchableOpacity
                                style={s.noteCancelBtn}
                                onPress={() => {
                                  setShowAddNote(false);
                                  setNewNote("");
                                }}
                                activeOpacity={0.8}
                              >
                                <Text style={s.noteCancelBtnText}>Cancelar</Text>
                              </TouchableOpacity>
                            </View>
                          </View>
                        </View>
                      )}

                      <View style={{ gap: spacing.md }}>
                        {journal.map((entry, index) => (
                          <View
                            key={entry.id}
                            style={[
                              s.journalEntryWrapper,
                              { transform: [{ rotate: `${ROTATIONS[index % ROTATIONS.length]}deg` }] },
                            ]}
                          >
                            <View style={s.journalEntryShadow} />
                            <View style={s.journalEntryCard}>
                              <View style={[
                                s.journalEntryIcon,
                                entry.type === "water"
                                  ? s.journalEntryIconWater
                                  : s.journalEntryIconNote,
                              ]}>
                                <Feather
                                  name={entry.type === "water" ? "droplet" : "edit-2"}
                                  size={16}
                                  color={entry.type === "water" ? colors.accent : colors.secondary}
                                />
                              </View>
                              <View style={s.journalEntryText}>
                                <Text style={s.journalEntryNote}>{entry.note}</Text>
                                <Text style={s.journalEntryDate}>{entry.date}</Text>
                              </View>
                            </View>
                          </View>
                        ))}
                      </View>
                    </View>

                    {plant ? (
                      <View style={s.deleteWrapper}>
                        <View style={s.deleteShadow} />
                        <TouchableOpacity
                          style={s.deleteBtn}
                          onPress={() => { onClose(); onDelete(plant); }}
                          activeOpacity={0.8}
                        >
                          <Feather name="trash-2" size={16} color={colors.error} />
                          <Text style={s.deleteBtnText}>Eliminar planta</Text>
                        </TouchableOpacity>
                      </View>
                    ) : null}
                  </View>
                </ScrollView>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </Modal>
  );
}