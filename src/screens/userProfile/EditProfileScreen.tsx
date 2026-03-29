import { LinearGradient } from "expo-linear-gradient";
import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { useForm, Controller, FieldErrors } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useAppTheme } from "@/theme/designSystem";
import { useEditProfileStyles } from "./EditProfileStyles";
import { editProfileSchema, EditProfileFormValues } from "@/schemas/editProfileSchema";
import { InputText } from "@/components/InputText";
import { Toast } from "@/components/Toast";
import { useToast } from "@/hooks/useToast";
import { userService } from "@/api/services/userService";

// ─── Constantes ───────────────────────────────────────────────────────────────

const CURRENT_USER_ID = "user-1";
const MOCK_AVATAR = "https://picsum.photos/200";

// ─── Componente ───────────────────────────────────────────────────────────────

export default function EditProfileScreen() {
  const s = useEditProfileStyles();
  const { colors, mode } = useAppTheme();
  const router = useRouter();
  const { toast, showToast, hideToast } = useToast();

  const [loading, setLoading] = useState(true);
  const [avatarUrl, setAvatarUrl] = useState(MOCK_AVATAR);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<EditProfileFormValues>({
    resolver: zodResolver(editProfileSchema),
    defaultValues: {
      nombre: "",
      apodo: "",
      descripcion: "",
      plantaFavorita: "",
      cumpleanos: "",
    },
    mode: "onBlur",
  });

  // ── Carga inicial del usuario ─────────────────────────────────────────────

  const fetchUser = useCallback(async () => {
    try {
      const user = await userService.getById(CURRENT_USER_ID);
      // Poblar el formulario con los datos reales
      reset({
        nombre: user.nombre ?? "",
        apodo: user.apodo ?? "",
        descripcion: user.descripcion ?? "",
        plantaFavorita: user.plantaFavorita ?? "",
        cumpleanos: user.cumpleanos ?? "",
      });
      if (user.image) setAvatarUrl(user.image);
    } catch {
      showToast("error", "No se pudieron cargar los datos del perfil.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  // ── Submit válido — llama al PUT de la API ────────────────────────────────

  const onSubmit = async (values: EditProfileFormValues) => {
    try {
      await userService.update(CURRENT_USER_ID, {
        nombre: values.nombre,
        apodo: values.apodo,
        descripcion: values.descripcion,
        plantaFavorita: values.plantaFavorita,
        cumpleanos: values.cumpleanos,
      });
      showToast("success", "Perfil actualizado correctamente.");
      // Reset con los nuevos valores para que isDirty vuelva a false
      reset(values);
    } catch {
      showToast("error", "Error al guardar los cambios. Intentá de nuevo.");
    }
  };

  // ── Submit inválido — muestra el primer error de Zod en el toast ──────────

  const onInvalid = (formErrors: FieldErrors<EditProfileFormValues>) => {
    const firstError = Object.values(formErrors)[0];
    if (firstError?.message) {
      showToast("error", firstError.message as string);
    }
  };

  const gradientColors =
    mode === "dark"
      ? ([colors.primary + "FF", colors.background + "00"] as const)
      : (["#9333EA", colors.background + "00"] as const);

  // ── Loading ───────────────────────────────────────────────────────────────

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: colors.background }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <View style={s.root}>

      <View pointerEvents="none" style={{ position: "absolute", top: 0, left: 0, right: 0, height: 260, zIndex: 0 }}>
        <LinearGradient colors={gradientColors} style={{ flex: 1 }} start={{ x: 0.5, y: 0 }} end={{ x: 0.5, y: 1 }} />
      </View>

      <Toast toast={toast} onHide={hideToast} />

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>

        <View style={s.header}>
          <TouchableOpacity style={s.backButton} onPress={() => router.back()}>
            <Text style={s.backButtonText}>←</Text>
          </TouchableOpacity>
          <Text style={s.headerTitle}>Editar perfil</Text>
        </View>

        <ScrollView
          contentContainerStyle={s.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={s.avatarSection}>
            <View style={s.avatarWrapper}>
              <Image source={{ uri: avatarUrl }} style={s.avatar} />
              <View style={s.avatarEditBadge}>
                <Text style={s.avatarEditBadgeText}>📷</Text>
              </View>
            </View>
          </View>

          <View style={s.section}>
            <Text style={s.sectionTitle}>Información personal</Text>

            <Controller control={control} name="nombre"
              render={({ field: { onChange, onBlur, value } }) => (
                <InputText label="Nombre" icon="👤" placeholder="Tu nombre"
                  value={value} onChangeText={onChange} onBlur={onBlur}
                  error={errors.nombre?.message} />
              )} />

            <Controller control={control} name="apodo"
              render={({ field: { onChange, onBlur, value } }) => (
                <InputText label="Apodo" icon="@" placeholder="tu_apodo"
                  value={value} onChangeText={onChange} onBlur={onBlur}
                  error={errors.apodo?.message} />
              )} />

            <Controller control={control} name="cumpleanos"
              render={({ field: { onChange, onBlur, value } }) => (
                <InputText label="Cumpleaños" icon="🎂" placeholder="14 Agosto"
                  value={value} onChangeText={onChange} onBlur={onBlur}
                  error={errors.cumpleanos?.message} />
              )} />
          </View>

          <View style={s.section}>
            <Text style={s.sectionTitle}>Sobre vos</Text>

            <Controller control={control} name="descripcion"
              render={({ field: { onChange, onBlur, value } }) => (
                <InputText label="Descripción" icon="📝" placeholder="Contá algo sobre vos..."
                  value={value} onChangeText={onChange} onBlur={onBlur}
                  multiline error={errors.descripcion?.message} />
              )} />

            <Controller control={control} name="plantaFavorita"
              render={({ field: { onChange, onBlur, value } }) => (
                <InputText label="Planta favorita" icon="🌿" placeholder="Ej: Monstera deliciosa"
                  value={value} onChangeText={onChange} onBlur={onBlur}
                  error={errors.plantaFavorita?.message} />
              )} />
          </View>

          <TouchableOpacity
            style={[s.saveButton, (!isDirty || isSubmitting) && s.saveButtonDisabled]}
            onPress={handleSubmit(onSubmit, onInvalid)}
            disabled={!isDirty || isSubmitting}
            activeOpacity={0.8}
          >
            <Text style={s.saveButtonText}>
              {isSubmitting ? "Guardando..." : "Guardar cambios"}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}