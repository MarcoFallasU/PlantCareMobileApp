import { zodResolver } from "@hookform/resolvers/zod";
import React, { useEffect, useMemo } from "react";
import { Controller, FieldErrors, useForm } from "react-hook-form";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

  


import { InputText } from "@/components/InputText";
import { Toast } from "@/components/Toast";
import { useToast } from "@/hooks/useToast";
import { EditPlantFormValues, editPlantSchema } from "@/schemas/editPlantSchema";
import { useAppTheme } from "@/theme/designSystem";

// ─── Tipos ────────────────────────────────────────────────────────────────────

export interface PlantData {
  id: string;
  name: string;
  species: string;
  category: string;
  wateringDays: number;
}

interface EditPlantModalProps {
  visible: boolean;
  plant: PlantData | null;
  onClose: () => void;
  onSave: (id: string, values: EditPlantFormValues) => Promise<void>;
}

// ─── Componente ───────────────────────────────────────────────────────────────

export function EditPlantModal({ visible, plant, onClose, onSave }: EditPlantModalProps) {
  const { colors, typography, spacing, radius, mode } = useAppTheme();
  const insets = useSafeAreaInsets();
  const isDark = mode === "dark";
  const { toast, showToast, hideToast } = useToast();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<EditPlantFormValues>({
    resolver: zodResolver(editPlantSchema),
    defaultValues: { name: "", species: "", category: "", wateringDays: "" },
  });

  useEffect(() => {
    if (plant) {
      reset({
        name: plant.name,
        species: plant.species,
        category: plant.category,
        wateringDays: String(plant.wateringDays),
      });
    }
  }, [plant, reset]);

  // ── Se llama cuando el form es válido ────────────────────────────────────

  const onSubmit = async (values: EditPlantFormValues) => {
    if (!plant) return;

    // 1. Informar al usuario que la sincronización está en proceso.
    //    El optimistic update ya ocurrió en PlantList antes de llegar aquí,
    //    así que los cambios ya son visibles en la UI.
    showToast("success", "Sincronizando cambios...");

    try {
      await onSave(plant.id, values);

      // 2. Confirmación: los datos llegaron al servidor correctamente.
      showToast("success", "Cambios guardados y sincronizados.");
      setTimeout(() => onClose(), 1200);
    } catch {
      // 3. El servidor falló — PlantList revertirá el optimistic update.
      showToast("error", "Sin conexión. Los cambios se sincronizarán cuando vuelva la red.");
    }
  };

  // ── Se llama cuando el form falla la validación de Zod ───────────────────

  const onInvalid = (formErrors: FieldErrors<EditPlantFormValues>) => {
    const firstError = Object.values(formErrors)[0];
    if (firstError?.message) {
      showToast("error", firstError.message as string);
    }
  };

  // ── Estilos del sheet ─────────────────────────────────────────────────────

  const s = useMemo(() => StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.55)",
      justifyContent: "flex-end",
    },
    sheet: {
      backgroundColor: isDark ? colors.surface : "#FFFFFF",
      borderTopLeftRadius: radius.xl,
      borderTopRightRadius: radius.xl,
      paddingTop: spacing.md,
      paddingHorizontal: spacing.lg,
      paddingBottom: insets.bottom + spacing.lg,
      maxHeight: "85%",
    },
    handle: {
      width: 40,
      height: 4,
      borderRadius: radius.full,
      backgroundColor: colors.primary + "40",
      alignSelf: "center",
      marginBottom: spacing.lg,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: spacing.lg,
    },
    title: {
      fontFamily: typography.fontFamily,
      fontSize: typography.titleSm,
      fontWeight: typography.weightBold,
      color: colors.textPrimary,
    },
    closeBtn: {
      width: 32,
      height: 32,
      borderRadius: radius.full,
      backgroundColor: colors.primary + "15",
      alignItems: "center",
      justifyContent: "center",
    },
    closeBtnText: { fontSize: 16, color: colors.textSecondary },
    fields: { gap: spacing.md },
    saveBtn: {
      marginTop: spacing.lg,
      paddingVertical: spacing.md,
      borderRadius: radius.xl,
      backgroundColor: colors.primary,
      alignItems: "center",
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.4,
      shadowRadius: 10,
      elevation: 8,
    },
    saveBtnDisabled: { backgroundColor: colors.primaryDisabled, shadowOpacity: 0, elevation: 0 },
    saveBtnText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      fontWeight: typography.weightBold,
      color: colors.textOnPrimary,
    },
  }), [colors, spacing, radius, typography, isDark, insets]);

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <TouchableWithoutFeedback onPress={onClose}>
          <View style={s.overlay}>
            <TouchableWithoutFeedback>
              <View style={s.sheet}>

                {/* Toast posicionado en la parte superior del sheet */}
                <Toast toast={toast} onHide={hideToast} />

                <View style={s.handle} />

                <View style={s.header}>
                  <Text style={s.title}>Editar planta</Text>
                  <TouchableOpacity style={s.closeBtn} onPress={onClose}>
                    <Text style={s.closeBtnText}>✕</Text>
                  </TouchableOpacity>
                </View>

                <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
                  <View style={s.fields}>

                    <Controller control={control} name="name"
                      render={({ field: { onChange, onBlur, value } }) => (
                        <InputText label="Nombre" icon="🪴" placeholder="Nombre de tu planta"
                          value={value} onChangeText={onChange} onBlur={onBlur}
                          error={errors.name?.message} />
                      )} />

                    <Controller control={control} name="species"
                      render={({ field: { onChange, onBlur, value } }) => (
                        <InputText label="Especie" icon="🌿" placeholder="Ej: Monstera deliciosa"
                          value={value} onChangeText={onChange} onBlur={onBlur}
                          error={errors.species?.message} />
                      )} />

                    <Controller control={control} name="category"
                      render={({ field: { onChange, onBlur, value } }) => (
                        <InputText label="Categoría" icon="🏷️" placeholder="Ej: Tropical, Suculenta..."
                          value={value} onChangeText={onChange} onBlur={onBlur}
                          error={errors.category?.message} />
                      )} />

                    <Controller control={control} name="wateringDays"
                      render={({ field: { onChange, onBlur, value } }) => (
                        <InputText label="Riego cada (días)" icon="💧" placeholder="Ej: 7"
                          value={value} onChangeText={onChange} onBlur={onBlur}
                          keyboardType="numeric" error={errors.wateringDays?.message} />
                      )} />
                  </View>

                  <TouchableOpacity
                    style={[s.saveBtn, isSubmitting && s.saveBtnDisabled]}
                    onPress={handleSubmit(onSubmit, onInvalid)}
                    disabled={isSubmitting}
                    activeOpacity={0.8}
                  >
                    <Text style={s.saveBtnText}>
                      {isSubmitting ? "Sincronizando..." : "Guardar cambios"}
                    </Text>
                  </TouchableOpacity>
                </ScrollView>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </Modal>
  );
}