import { Feather } from "@expo/vector-icons";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import { Controller, FieldErrors, useForm } from "react-hook-form";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { userService } from "@/api/services/userService";
import { InputText } from "@/components/InputText";
import { Toast } from "@/components/Toast";
import { useToast } from "@/hooks/useToast";
import { EditProfileFormValues, editProfileSchema } from "@/schemas/editProfileSchema";
import { useAppTheme } from "@/theme/designSystem";
import { useEditProfileStyles } from "./EditProfileStyles";

const CURRENT_USER_ID = "user-1";

export default function EditProfileScreen() {
  const theme  = useAppTheme();
  const s      = useEditProfileStyles(theme);
  const { colors } = theme;
  const router = useRouter();
  const { toast, showToast, hideToast } = useToast();

  const [loading, setLoading] = useState(true);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<EditProfileFormValues>({
    resolver: zodResolver(editProfileSchema),
    defaultValues: {
      nombre:         "",
      apodo:          "",
      descripcion:    "",
      plantaFavorita: "",
      cumpleanos:     "",
    },
    mode: "onBlur",
  });

  const fetchUser = useCallback(async () => {
    try {
      const user = await userService.getById(CURRENT_USER_ID);
      reset({
        nombre:         user.nombre         ?? "",
        apodo:          user.apodo          ?? "",
        descripcion:    user.descripcion    ?? "",
        plantaFavorita: user.plantaFavorita ?? "",
        cumpleanos:     user.cumpleanos     ?? "",
      });
    } catch {
      showToast("error", "No se pudieron cargar los datos del perfil.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchUser(); }, [fetchUser]);

  const onSubmit = async (values: EditProfileFormValues) => {
    try {
      await userService.update(CURRENT_USER_ID, {
        nombre:         values.nombre,
        apodo:          values.apodo,
        descripcion:    values.descripcion,
        plantaFavorita: values.plantaFavorita,
        cumpleanos:     values.cumpleanos,
      });
      showToast("success", "Perfil actualizado correctamente.");
      reset(values);
    } catch {
      showToast("error", "Error al guardar los cambios. Intentá de nuevo.");
    }
  };

  const onInvalid = (formErrors: FieldErrors<EditProfileFormValues>) => {
    const firstError = Object.values(formErrors)[0];
    if (firstError?.message) {
      showToast("error", firstError.message as string);
    }
  };

  if (loading) {
    return (
      <View style={s.centered}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <View style={s.root}>
      <Toast toast={toast} onHide={hideToast} />

      <View style={s.header}>
        <View style={s.headerAccentBar} />
        <TouchableOpacity
          style={s.backButton}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Feather name="arrow-left" size={18} color={colors.textOnSurface} />
        </TouchableOpacity>
        <Text style={s.headerTitle}>Editar perfil</Text>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={s.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={s.avatarSection}>
            <View style={s.avatarWrapper}>
              <View style={s.avatarShadow} />
              <View style={[s.avatar, { alignItems: "center", justifyContent: "center" }]}>
                <Feather name="user" size={40} color={colors.textSecondary} />
              </View>
              <TouchableOpacity style={s.avatarEditBadge} activeOpacity={0.8}>
                <Feather name="camera" size={14} color={colors.textOnPrimary} />
              </TouchableOpacity>
            </View>
          </View>

          <View style={s.sectionWrapper}>
            <View style={s.sectionShadow} />
            <View style={[s.sectionCard, { transform: [{ rotate: "-0.5deg" }] }]}>
              <Text style={s.sectionTitle}>Información personal</Text>
              <View style={s.sectionDivider} />

              <Controller
                control={control}
                name="nombre"
                render={({ field: { onChange, onBlur, value } }) => (
                  <InputText
                    label="Nombre"
                    icon="user"
                    placeholder="Tu nombre"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    error={errors.nombre?.message}
                  />
                )}
              />

              <Controller
                control={control}
                name="apodo"
                render={({ field: { onChange, onBlur, value } }) => (
                  <InputText
                    label="Apodo"
                    icon="at-sign"
                    placeholder="tu_apodo"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    error={errors.apodo?.message}
                  />
                )}
              />

              <Controller
                control={control}
                name="cumpleanos"
                render={({ field: { onChange, onBlur, value } }) => (
                  <InputText
                    label="Cumpleaños"
                    icon="gift"
                    placeholder="14 Agosto"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    error={errors.cumpleanos?.message}
                  />
                )}
              />
            </View>
          </View>

          <View style={s.sectionWrapper}>
            <View style={s.sectionShadow} />
            <View style={[s.sectionCard, { transform: [{ rotate: "0.5deg" }] }]}>
              <Text style={s.sectionTitle}>Sobre vos</Text>
              <View style={s.sectionDivider} />

              <Controller
                control={control}
                name="descripcion"
                render={({ field: { onChange, onBlur, value } }) => (
                  <InputText
                    label="Descripción"
                    icon="file-text"
                    placeholder="Contá algo sobre vos..."
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    multiline
                    error={errors.descripcion?.message}
                  />
                )}
              />

              <Controller
                control={control}
                name="plantaFavorita"
                render={({ field: { onChange, onBlur, value } }) => (
                  <InputText
                    label="Planta favorita"
                    icon="heart"
                    placeholder="Ej: Monstera deliciosa"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    error={errors.plantaFavorita?.message}
                  />
                )}
              />
            </View>
          </View>

          <TouchableOpacity
            style={s.saveButton}
            onPress={handleSubmit(onSubmit, onInvalid)}
            disabled={!isDirty || isSubmitting}
            activeOpacity={0.8}
          >
            <View style={s.saveButtonShadow} />
            <View style={[
              s.saveButtonInner,
              (!isDirty || isSubmitting) && s.saveButtonInnerDisabled,
            ]}>
              <Feather
                name={isSubmitting ? "loader" : "check"}
                size={16}
                color={colors.textOnPrimary}
              />
              <Text style={s.saveButtonText}>
                {isSubmitting ? "Guardando..." : "Guardar cambios"}
              </Text>
            </View>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}