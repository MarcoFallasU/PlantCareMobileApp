import { BlurView } from "expo-blur";
import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ToastState } from "@/hooks/useToast";
import { useAppTheme } from "@/theme/designSystem";

// ─── Constantes de animación ──────────────────────────────────────────────────

const SLIDE_DISTANCE = -80; // cuántos px sube al ocultarse (negativo = hacia arriba)
const ANIM_IN_MS     = 350;
const ANIM_OUT_MS    = 300;

// ─── Íconos por tipo ──────────────────────────────────────────────────────────

const ICONS: Record<ToastState["type"], string> = {
  success: "✓",
  error:   "✕",
};

// ─── Props ────────────────────────────────────────────────────────────────────

interface ToastProps {
  toast: ToastState;
  onHide: () => void;
}

// ─── Componente ───────────────────────────────────────────────────────────────

export function Toast({ toast, onHide }: ToastProps) {
  const { colors, typography, spacing, radius, mode } = useAppTheme();
  const insets = useSafeAreaInsets();
  const isDark = mode === "dark";

  // Valor animado: empieza fuera de pantalla (arriba)
  const translateY = useRef(new Animated.Value(SLIDE_DISTANCE)).current;
  const opacity    = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (toast.visible) {
      // Entra: baja desde arriba
      Animated.parallel([
        Animated.spring(translateY, {
          toValue: 0,
          useNativeDriver: true,
          damping: 18,
          stiffness: 200,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: ANIM_IN_MS,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      // Sale: sube hacia arriba
      Animated.parallel([
        Animated.timing(translateY, {
          toValue: SLIDE_DISTANCE,
          duration: ANIM_OUT_MS,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0,
          duration: ANIM_OUT_MS,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [toast.visible]);

  // Color del acento según tipo
  const accentColor = toast.type === "success" ? "#22C55E" : colors.error;

  // Color del ícono de fondo
  const iconBgColor =
    toast.type === "success"
      ? "#22C55E" + "25"
      : colors.error + "25";

  const s = StyleSheet.create({
    container: {
      position: "absolute",
      top: insets.top + spacing.sm,
      left: spacing.lg,
      right: spacing.lg,
      zIndex: 9999,
      borderRadius: radius.xl,
      overflow: "hidden",
      // Borde claro característico de la app
      borderWidth: 1,
      borderColor: accentColor + "50",
    },
    blur: {
      // El blur ocupa todo el container
      ...StyleSheet.absoluteFillObject,
      // Capa semiopaca encima del blur para dar fondo
      backgroundColor: isDark
        ? colors.surface + "E0"
        : "#FFFFFFE8",
    },
    inner: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.sm,
      paddingVertical: spacing.md,
      paddingHorizontal: spacing.md,
    },
    iconWrap: {
      width: 32,
      height: 32,
      borderRadius: radius.full,
      backgroundColor: iconBgColor,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1,
      borderColor: accentColor + "40",
    },
    iconText: {
      fontSize: 14,
      fontWeight: typography.weightBold,
      color: accentColor,
    },
    message: {
      flex: 1,
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      fontWeight: typography.weightMedium,
      color: colors.textPrimary,
      lineHeight: typography.bodyMd * 1.4,
    },
    closeBtn: {
      width: 28,
      height: 28,
      borderRadius: radius.full,
      backgroundColor: isDark ? colors.primary + "20" : colors.primary + "12",
      alignItems: "center",
      justifyContent: "center",
    },
    closeBtnText: {
      fontSize: 12,
      fontWeight: typography.weightBold,
      color: colors.textSecondary,
    },
  });

  return (
    <Animated.View
      style={[s.container, { transform: [{ translateY }], opacity }]}
      pointerEvents={toast.visible ? "auto" : "none"}
    >
      <BlurView
        intensity={60}
        tint={isDark ? "dark" : "light"}
        style={s.blur}
      />
      <Animated.View style={s.inner}>
        {/* Ícono con fondo coloreado */}
        <Animated.View style={s.iconWrap}>
          <Text style={s.iconText}>{ICONS[toast.type]}</Text>
        </Animated.View>

        <Text style={s.message}>{toast.message}</Text>

        {/* Botón de cierre manual */}
        <TouchableOpacity style={s.closeBtn} onPress={onHide} activeOpacity={0.7}>
          <Text style={s.closeBtnText}>✕</Text>
        </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );
}