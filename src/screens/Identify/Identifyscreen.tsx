// src/screens/Identify/Identifyscreen.tsx
import { plantService } from "@/api/services/plantService";
import { BottomNavBar, NavTab } from "@/components/BottomNavBar";
import { TapedCard } from "@/components/TapedCard";
import { useCamera } from "@/hooks/useCamera";
import { useAppTheme } from "@/theme/designSystem";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useCallback, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Animated,
  Image,
  Linking,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { staticStyles as S, dynamicStyles } from "./IdentifyStyles";


// ─── Tipos ────────────────────────────────────────────────────────────────────
interface IdentificationResult {
  name: string;
  scientificName: string;
  confidence: number;
  description: string;
  careLevel: "Easy" | "Moderate" | "Expert";
  sunlight: string;
  water: string;
  humidity: string;
  isPlant: boolean;
}

type ScreenState = "capture" | "preview" | "result";

// ─── Helpers de permisos ──────────────────────────────────────────────────────

/**
 * Abre la pantalla de configuración del sistema para que el usuario
 * pueda conceder el permiso manualmente cuando ya fue denegado permanentemente.
 */
function openAppSettings() {
  Linking.openSettings().catch(() => {
    Alert.alert(
      "No se pudo abrir Configuración",
      "Por favor abre la configuración de la app manualmente y concede los permisos necesarios."
    );
  });
}

/**
 * Determina si un estado de permiso de Expo significa "bloqueado permanentemente".
 * Expo usa el string "denied" en iOS y "never_ask_again" en Android.
 */
function isPermissionBlocked(status: string | null | undefined): boolean {
  return status === "denied" || status === "never_ask_again";
}

// ─── Sub-componentes ──────────────────────────────────────────────────────────

function BrutalistShadow({ D }: { D: ReturnType<typeof dynamicStyles> }) {
  return <View pointerEvents="none" style={[S.shadow, D.shadow]} />;
}

function BrutalistCard({
  children,
  rotation = 0,
  style,
  D,
}: {
  children: React.ReactNode;
  rotation?: number;
  style?: object;
  D: ReturnType<typeof dynamicStyles>;
}) {
  return (
    <View style={{ transform: [{ rotate: `${rotation}deg` }] }}>
      <View style={[S.card, D.card, style]}>{children}</View>
      <BrutalistShadow D={D} />
    </View>
  );
}

function StampBadge({
  children,
  variant = "primary",
  D,
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "accent";
  D: ReturnType<typeof dynamicStyles>;
}) {
  const bgStyle =
    variant === "primary" ? D.stampBadgePrimary :
      variant === "secondary" ? D.stampBadgeSecondary :
        D.stampBadgeAccent;
  const textStyle =
    variant === "primary" ? D.stampBadgePrimaryText :
      variant === "secondary" ? D.stampBadgeSecondaryText :
        D.stampBadgeAccentText;
  return (
    <View style={[S.stampBadge, D.stampBadge, bgStyle]}>
      <Text style={[S.stampBadgeText, textStyle]}>{children}</Text>
    </View>
  );
}

function BrutalistButton({
  label, onPress, disabled, variant = "primary", icon, flex, D,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: "primary" | "secondary" | "accent";
  icon?: React.ReactNode;
  flex?: number;
  D: ReturnType<typeof dynamicStyles>;
}) {
  const scale = useRef(new Animated.Value(1)).current;
  const shadowOpacity = useRef(new Animated.Value(1)).current;

  const bgStyle = disabled ? D.buttonDisabled :
    variant === "primary" ? D.buttonPrimary :
      variant === "secondary" ? D.buttonSecondary : D.buttonAccent;
  const labelStyle = disabled ? D.buttonLabelDisabled :
    variant === "primary" ? D.buttonLabelPrimary : D.buttonLabelOnDark;

  const handlePressIn = () => {
    Animated.parallel([
      Animated.spring(scale, { toValue: 0.97, useNativeDriver: false, stiffness: 400, damping: 30 }),
      Animated.timing(shadowOpacity, { toValue: 0, duration: 80, useNativeDriver: false }),
    ]).start();
  };
  const handlePressOut = () => {
    Animated.parallel([
      Animated.spring(scale, { toValue: 1, useNativeDriver: false, stiffness: 400, damping: 30 }),
      Animated.timing(shadowOpacity, { toValue: 1, duration: 80, useNativeDriver: false }),
    ]).start();
  };

  return (
    <View style={{ flex, position: "relative" }}>
      <Animated.View
        pointerEvents="none"
        style={[S.buttonShadow, D.buttonShadow, { opacity: shadowOpacity }]}
      />
      <TouchableOpacity
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled}
        activeOpacity={1}
      >
        <Animated.View style={[S.button, D.buttonBorderColor, bgStyle, { transform: [{ scale }] }]}>
          {icon}
          <Text style={[S.buttonLabel, labelStyle]}>{label}</Text>
        </Animated.View>
      </TouchableOpacity>
    </View>
  );
}

// ─── Card de permiso denegado ─────────────────────────────────────────────────
/**
 * Se usa cuando el usuario denegó un permiso.
 *
 * - `isBlocked = false` → el sistema puede volver a mostrar el diálogo nativo
 *   (primera vez que se deniega en Android, o "Ask Again" en iOS).
 *   El botón llama directamente a `onRequest`.
 *
 * - `isBlocked = true`  → el sistema ya no mostrará el diálogo (denegado
 *   permanentemente). El botón abre Configuración del sistema para que el
 *   usuario lo active manualmente.
 */
function PermissionDeniedCard({
  icon,
  title,
  message,
  onRequest,
  isBlocked,
  D,
  theme,
}: {
  icon: string;
  title: string;
  message: string;
  onRequest: () => void;
  isBlocked: boolean;
  D: ReturnType<typeof dynamicStyles>;
  theme: ReturnType<typeof useAppTheme>;
}) {
  return (
    <BrutalistCard rotation={-1} D={D}>
      <View style={[S.viewfinder, D.viewfinder, { gap: 16 }]}>
        <View style={[S.viewfinderIconBox, D.viewfinderIconBox]}>
          <Ionicons name={icon as any} size={40} color={theme.colors.textOnSurface} />
        </View>
        <Text style={[S.viewfinderTitle, D.viewfinderTitle, { textAlign: "center" }]}>
          {title}
        </Text>
        <Text style={[S.viewfinderSubtitle, D.viewfinderSubtitle, { textAlign: "center" }]}>
          {message}
        </Text>
        <BrutalistButton
          label={isBlocked ? "Abrir Configuración" : "Permitir acceso"}
          variant="primary"
          onPress={isBlocked ? openAppSettings : onRequest}
          D={D}
          icon={
            <Ionicons
              name={isBlocked ? "settings-outline" : "shield-checkmark-outline"}
              size={18}
              color={theme.colors.textOnPrimary}
            />
          }
        />
      </View>
    </BrutalistCard>
  );
}

// ─── Pantalla principal ───────────────────────────────────────────────────────
export default function IdentifyScreen() {
  const theme = useAppTheme();
  const D = dynamicStyles(theme);
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);

  const {
    isCameraGranted,
    isMediaGranted,
    cameraPermission,
    mediaPermission,
    requestCameraPermission,
    requestMediaPermission,
    pickFromGallery,
  } = useCamera();

  const [screenState, setScreenState] = useState<ScreenState>("capture");
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isIdentifying, setIsIdentifying] = useState(false);
  const [result, setResult] = useState<IdentificationResult | null>(null);

  const fadeAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;

  // ── Flags de estado de permisos ────────────────────────────────────────────
  const cameraIsBlocked = isPermissionBlocked(cameraPermission);
  const cameraIsDenied = !isCameraGranted && cameraPermission !== "undetermined";
  const mediaIsBlocked = isPermissionBlocked(mediaPermission);
  const mediaIsDenied = !isMediaGranted && mediaPermission !== "undetermined";

  const animateTransition = useCallback(
    (nextState: ScreenState, callback: () => void) => {
      Animated.parallel([
        Animated.timing(fadeAnim, { toValue: 0, duration: 150, useNativeDriver: false }),
        Animated.timing(slideAnim, { toValue: -20, duration: 150, useNativeDriver: false }),
      ]).start(() => {
        callback();
        setScreenState(nextState);
        slideAnim.setValue(20);
        Animated.parallel([
          Animated.timing(fadeAnim, { toValue: 1, duration: 200, useNativeDriver: false }),
          Animated.spring(slideAnim, { toValue: 0, useNativeDriver: false, stiffness: 300, damping: 28 }),
        ]).start();
      });
    },
    [fadeAnim, slideAnim]
  );

  // ── Tomar foto con cámara ──────────────────────────────────────────────────
  const handleCamera = useCallback(async () => {
    if (!isCameraGranted) {
      await requestCameraPermission();
      // Verificar si ahora tiene permiso y abrir directamente
      const { Camera } = await import("expo-camera");
      const { granted } = await Camera.getCameraPermissionsAsync();
      if (!granted) return; // sigue sin permiso, no hacer nada
    }

    const { launchCameraAsync } = await import("expo-image-picker");
    const res = await launchCameraAsync({
      mediaTypes: ["images"],
      quality: 0.8,
    });
    if (!res.canceled) {
      animateTransition("preview", () => setCapturedImage(res.assets[0].uri));
    }
  }, [isCameraGranted, requestCameraPermission, animateTransition]);

  // ── Abrir galería ──────────────────────────────────────────────────────────
  const handleGallery = useCallback(async () => {
    if (!isMediaGranted) {
      if (mediaIsBlocked) {
        // Ya fue bloqueado permanentemente — dirigir a Configuración
        Alert.alert(
          "Acceso a galería bloqueado",
          "Habilitaste el bloqueo manualmente. Para usar la galería, ve a Configuración y permite el acceso a fotos.",
          [
            { text: "Cancelar", style: "cancel" },
            { text: "Abrir Configuración", onPress: openAppSettings },
          ]
        );
      } else {
        // Primera denegación o "undetermined" — el sistema puede volver a preguntar
        await requestMediaPermission();
      }
      return;
    }
    const uri = await pickFromGallery();
    if (uri) animateTransition("preview", () => setCapturedImage(uri));
  }, [isMediaGranted, mediaIsBlocked, requestMediaPermission, pickFromGallery, animateTransition]);

  const handleReset = useCallback(() => {
    animateTransition("capture", () => {
      setCapturedImage(null);
      setResult(null);
    });
  }, [animateTransition]);

  // ── Identificar con Groq via backend ──────────────────────────────────────
  const handleIdentify = useCallback(async () => {
    if (!capturedImage) return;
    setIsIdentifying(true);

    try {
      const formData = new FormData();
      formData.append("file", {
        uri: capturedImage,
        name: "plant.jpg",
        type: "image/jpeg",
      } as any);

      const response = await fetch(
        "https://plantcareapi-67w6.onrender.com/api/plants/identify",
        { method: "POST", body: formData }
      );

      if (!response.ok) throw new Error(`Error ${response.status}`);
      const data: IdentificationResult = await response.json();
      setIsIdentifying(false);

      if (!data.isPlant) {
        Alert.alert("No se detectó una planta", "Intenta con una foto más clara.", [{ text: "Intentar de nuevo", onPress: handleReset }]);
        return;
      }
      animateTransition("result", () => setResult(data));
    } catch (error) {
      setIsIdentifying(false);
      Alert.alert("Error de identificación", `${error}`, [{ text: "OK" }]);
    }
  }, [capturedImage, animateTransition, handleReset]);

  const handleSavePlant = useCallback(async () => {
    if (!result) return;
    setIsSaving(true);
    try {
      await plantService.create({
        userId: "user-1",
        name: result.name,
        species: result.scientificName,
        category: "Identificada",
        health: "okay",
        image: capturedImage ?? undefined,
      });
      Alert.alert(
        "¡Planta agregada! 🌿",
        `${result.name} fue guardada en tu colección.`,
        [{ text: "Ver colección", onPress: () => router.push("/identify" as any) }]
      );
    } catch {
      Alert.alert("Error", "No se pudo guardar la planta. Intenta de nuevo.");
    } finally {
      setIsSaving(false);
    }
  }, [result, capturedImage, router]);

  const handleNavTabPress = useCallback((tab: NavTab) => {
    if (tab === "identify") return;
    const paths: Record<NavTab, string> = {
      home: "/",
      identify: "/identify",
      collection: "/plant-list",
      profile: "/",
    };
    router.push(paths[tab] as any);
  }, [router]);

  // ─── Renders por estado ────────────────────────────────────────────────────

  const renderCapture = () => (
    <View style={S.section}>

      {/*
        ── Viewfinder / card de cámara ─────────────────────────────────────
        Casos posibles:
          A) "undetermined"   → nunca se pidió → mostramos el viewfinder normal
             (al presionar "Tomar Foto" se disparará el diálogo del sistema).
          B) denegado pero no bloqueado → card con botón "Permitir acceso"
             (el sistema puede volver a mostrar el diálogo).
          C) bloqueado permanentemente  → card con botón "Abrir Configuración".
      */}
      {cameraIsDenied ? (
        <PermissionDeniedCard
          icon="camera-off-outline"
          title="Sin acceso a la cámara"
          message={
            cameraIsBlocked
              ? "El acceso fue bloqueado. Para poder tomar fotos, habilítalo desde la Configuración del sistema."
              : "Necesitamos permiso para tomar fotos de tus plantas. Puedes seguir usando la galería."
          }
          isBlocked={cameraIsBlocked}
          onRequest={requestCameraPermission}
          D={D}
          theme={theme}
        />
      ) : (
        // "undetermined" o ya concedido → viewfinder normal
        <BrutalistCard rotation={1} D={D}>
          <View style={[S.viewfinder, D.viewfinder]}>
            <View style={[S.viewfinderIconBox, D.viewfinderIconBox]}>
              <Ionicons name="camera" size={40} color={theme.colors.textOnSurface} />
            </View>
            <Text style={[S.viewfinderTitle, D.viewfinderTitle]}>Listo para identificar</Text>
            <Text style={[S.viewfinderSubtitle, D.viewfinderSubtitle]}>
              Toma una foto clara de la planta
            </Text>
          </View>
        </BrutalistCard>
      )}

      {/*
        ── Card de galería bloqueada ────────────────────────────────────────
        Solo aparece si el acceso a la galería fue bloqueado permanentemente.
        Si solo fue denegado (puede volver a preguntar), el botón de galería
        lo maneja silenciosamente al presionarlo.
      */}
      {mediaIsBlocked && (
        <PermissionDeniedCard
          icon="images-outline"
          title="Sin acceso a la galería"
          message="El acceso a tus fotos fue bloqueado. Habilítalo desde la Configuración para poder subir imágenes."
          isBlocked={true}
          onRequest={requestMediaPermission}
          D={D}
          theme={theme}
        />
      )}

      <View style={S.row}>
        {/*
          Botón de cámara:
          - Si está concedido o "undetermined" → activo (pide permiso al presionar si es undetermined).
          - Si está bloqueado → lo deshabilitamos porque el card ya ofrece la acción.
        */}
        <BrutalistButton
          label="Tomar Foto"
          variant="primary"
          onPress={handleCamera}
          disabled={cameraIsBlocked}
          flex={1}
          D={D}
          icon={<Ionicons name="camera-outline" size={20} color={theme.colors.textOnPrimary} />}
        />
        <View style={S.rowSpacer} />

        {/*
          Botón de galería:
          - Siempre visible y activo.
          - Si está bloqueado, `handleGallery` muestra Alert con opción de ir a Configuración.
          - Si solo fue denegado (puede preguntar de nuevo), `handleGallery` vuelve a pedir permiso.
          - Si está concedido, abre el picker directamente.
        */}
        <BrutalistButton
          label={
            mediaIsBlocked
              ? "Galería (bloqueada)"
              : mediaIsDenied
                ? "Galería (permitir)"
                : "Galería"
          }
          variant="secondary"
          onPress={handleGallery}
          flex={1}
          D={D}
          icon={<MaterialCommunityIcons name="image-plus" size={20} color={theme.colors.textOnSurface} />}
        />
      </View>

      <TapedCard title="Tips para mejores resultados" rotation={-1}>
        {[
          "Acércate a las hojas",
          "La buena iluminación mejora la precisión",
          "Incluye características únicas si son visibles",
        ].map((tip, i) => (
          <Text key={i} style={[S.tipItem, D.tipItem]}>— {tip}</Text>
        ))}
      </TapedCard>
    </View>
  );

  const renderPreview = () => (
    <View style={S.section}>
      <View>
        <View style={[S.imagePreviewCard, D.imagePreviewCard]}>
          {capturedImage && (
            <Image source={{ uri: capturedImage }} style={S.previewImage} resizeMode="cover" />
          )}
          <TouchableOpacity onPress={handleReset} style={[S.closeButton, D.closeButton]}>
            <Ionicons name="close" size={18} color={theme.colors.textPrimary} />
          </TouchableOpacity>
        </View>
        <BrutalistShadow D={D} />
      </View>

      <BrutalistButton
        label={isIdentifying ? "Identificando..." : "Identificar esta planta"}
        variant="accent"
        onPress={handleIdentify}
        disabled={isIdentifying}
        D={D}
        icon={
          isIdentifying
            ? <ActivityIndicator size="small" color={theme.colors.textOnSurface} />
            : <MaterialCommunityIcons name="auto-fix" size={20} color={theme.colors.textOnSurface} />
        }
      />

      {isIdentifying && (
        <Text style={[S.progressHint, D.progressHint]}>Analizando morfología foliar...</Text>
      )}
    </View>
  );

  const renderResult = () => {
    if (!result) return null;
    const careLevelVariant: "primary" | "secondary" | "accent" =
      result.careLevel === "Easy" ? "secondary" :
        result.careLevel === "Moderate" ? "primary" : "accent";

    return (
      <View style={S.section}>
        <BrutalistCard rotation={0.5} D={D}>
          <View style={S.resultImageWrapper}>
            {capturedImage && (
              <Image
                source={{ uri: capturedImage }}
                style={{ width: "100%", height: "100%" }}
                resizeMode="cover"
              />
            )}
            <View style={S.confidenceBadgeWrapper}>
              <StampBadge
                variant={result.confidence >= 80 ? "secondary" : result.confidence >= 60 ? "primary" : "accent"}
                D={D}
              >
                {result.confidence}% Match
              </StampBadge>
            </View>
          </View>

          <View style={[S.resultInfo, D.resultInfo]}>
            <View>
              <Text style={[S.resultName, D.resultName]}>{result.name}</Text>
              <Text style={[S.resultScientific, D.resultScientific]}>{result.scientificName}</Text>
            </View>
            <View style={S.badgesRow}>
              <StampBadge variant={careLevelVariant} D={D}>
                {result.careLevel === "Easy" ? "Fácil" :
                  result.careLevel === "Moderate" ? "Moderado" : "Experto"} — Cuidado
              </StampBadge>
              <StampBadge variant={result.confidence >= 80 ? "secondary" : "accent"} D={D}>
                {result.confidence >= 80 ? "Alta confianza" : result.confidence >= 60 ? "Confianza media" : "Baja confianza"}
              </StampBadge>
            </View>
            <Text style={[S.resultDescription, D.resultDescription]}>{result.description}</Text>
            <View style={[S.divider, D.divider]} />
            {[
              { label: "☀️ Luz", value: result.sunlight },
              { label: "💧 Agua", value: result.water },
              { label: "🌫 Humedad", value: result.humidity },
            ].map(({ label, value }) => (
              <View key={label} style={S.careRow}>
                <Text style={[S.careLabel, D.careLabel]}>{label}</Text>
                <Text style={[S.careValue, D.careValue]}>{value}</Text>
              </View>
            ))}
          </View>
        </BrutalistCard>

        <View style={S.row}>
          <BrutalistButton label="Identificar otra" variant="primary" onPress={handleReset} flex={1} D={D} />
          <View style={S.rowSpacer} />
          <BrutalistButton
            label={isSaving ? "Guardando..." : "Agregar"}
            variant="secondary"
            flex={1}
            D={D}
            disabled={isSaving}
            onPress={handleSavePlant}
          />
        </View>
      </View>
    );
  };

  // ─── Root render ───────────────────────────────────────────────────────────
  return (
    <View style={[S.root, D.root]}>
      <View style={[S.tabHeader, D.header, { paddingTop: insets.top + 8 }]}>
        <Text style={[S.headerTitle, D.headerTitle]}>Identificar Planta</Text>
        <Text style={[S.headerSubtitle, D.headerSubtitle]}>Toma o sube una foto</Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={[S.scrollContent, { paddingBottom: insets.bottom + 90 }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
          {screenState === "capture" && renderCapture()}
          {screenState === "preview" && renderPreview()}
          {screenState === "result" && renderResult()}
        </Animated.View>
      </ScrollView>

      <BottomNavBar activeTab="identify" onTabPress={handleNavTabPress} />
    </View>
  );
}