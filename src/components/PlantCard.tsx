import { Feather } from "@expo/vector-icons";
import React, { useRef, useState } from "react";
import {
  Dimensions,
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

import { Plant } from "@/api/services/plantService";
import { useAppTheme } from "@/theme/designSystem";
import { HEALTH_COLORS, SHADOW_OFFSET } from "../screens/UserPlantList/UserPlantListStyles";
import { PlantDetailModal } from "../screens/userProfile/PlantDetailModal";

const SCREEN_WIDTH  = Dimensions.get("window").width;
const DROPDOWN_WIDTH = 140;

interface PlantCardProps {
  plant: Plant;
  index: number;
  onEdit:   (plant: Plant) => void;
  onDelete: (plant: Plant) => void;
}

export function PlantCard({ plant, index, onEdit, onDelete }: PlantCardProps) {
  const theme = useAppTheme();
  const { colors, typography, spacing } = theme;
  const health = plant.health ?? "okay";

  const triggerRef = useRef<View>(null);
  const [detailVisible, setDetailVisible] = useState(false);
  const [menuVisible,   setMenuVisible]   = useState(false);
  const [menuPos,       setMenuPos]       = useState({ top: 0, left: 0 });

  const handleMenuOpen = () => {
    if (!triggerRef.current) return;
    triggerRef.current.measure((_x, _y, width, height, pageX, pageY) => {
      const wouldOverflow = pageX + DROPDOWN_WIDTH > SCREEN_WIDTH - spacing.lg;
      const left = wouldOverflow ? pageX + width - DROPDOWN_WIDTH : pageX;
      setMenuPos({ top: pageY + height + 4, left });
      setMenuVisible(true);
    });
  };

  const s = StyleSheet.create({
    wrapper: {
      width: "47%",
      marginBottom: SHADOW_OFFSET.y,
    },
    shadow: {
      position: "absolute",
      top: SHADOW_OFFSET.y,
      left: SHADOW_OFFSET.x,
      right: -SHADOW_OFFSET.x,
      bottom: -SHADOW_OFFSET.y,
      backgroundColor: colors.textPrimary,
      opacity: 0.2,
    },
    card: {
      backgroundColor: index % 2 === 1 ? colors.container : colors.surface,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      overflow: "hidden",
    },
    image: {
      width: "100%",
      aspectRatio: 1,
      backgroundColor: colors.container,
      borderBottomWidth: 2,
      borderBottomColor: colors.textPrimary,
    },
    menuTrigger: {
      position: "absolute",
      top: spacing.xs,
      right: spacing.xs,
      width: 28,
      height: 28,
      borderWidth: 2,
      borderColor: colors.textPrimary,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.container,
      zIndex: 1,
    },
    body: {
      padding: spacing.sm,
      gap: spacing.xs,
    },
    name: {
      fontSize: typography.bodyMd,
      fontFamily: typography.fontFamily,
      fontWeight: typography.weightBold,
      color: colors.textOnSurface,
      letterSpacing: -0.2,
    },
    species: {
      fontSize: typography.caption,
      fontFamily: typography.fontFamily,
      fontWeight: typography.weightMedium,
      color: colors.accent,
    },
    divider: {
      borderTopWidth: 1,
      borderStyle: "dashed",
      borderColor: colors.textPrimary,
      opacity: 0.3,
    },
    footer: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    lastWateredRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 3,
    },
    lastWateredText: {
      fontSize: typography.caption - 1,
      fontFamily: typography.fontFamily,
      color: colors.textSecondary,
    },
    healthDot: {
      width: 8,
      height: 8,
      borderWidth: 1.5,
      borderColor: colors.textPrimary,
      backgroundColor: HEALTH_COLORS[health],
    },
    overlay: {
      flex: 1,
      backgroundColor: "transparent",
    },
    dropdownWrapper: {
      position: "absolute",
      width: DROPDOWN_WIDTH,
    },
    dropdownShadow: {
      position: "absolute",
      top: SHADOW_OFFSET.y,
      left: SHADOW_OFFSET.x,
      right: -SHADOW_OFFSET.x,
      bottom: -SHADOW_OFFSET.y,
      backgroundColor: colors.textPrimary,
      opacity: 0.2,
    },
    dropdown: {
      backgroundColor: colors.surface,
      borderWidth: 2,
      borderColor: colors.textPrimary,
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
      borderTopWidth: 1,
      borderStyle: "dashed",
      borderColor: colors.textPrimary,
    },
    dropdownText: {
      fontFamily: typography.fontFamily,
      fontSize: typography.bodyMd,
      fontWeight: typography.weightMedium,
      color: colors.textOnSurface,
    },
    dropdownTextDelete: {
      color: colors.error,
    },
  });

  return (
    <View style={s.wrapper}>
      <View style={s.shadow} />
      <TouchableOpacity
        style={s.card}
        onPress={() => setDetailVisible(true)}
        activeOpacity={0.85}
      >
        <View>
          <Image
            source={{ uri: plant.image ?? "https://picsum.photos/seed/plant/200" }}
            style={s.image}
          />
          <TouchableOpacity
            ref={triggerRef}
            style={s.menuTrigger}
            onPress={(e) => {
              e.stopPropagation();
              handleMenuOpen();
            }}
            activeOpacity={0.7}
          >
            <Feather name="more-horizontal" size={14} color={colors.textOnSurface} />
          </TouchableOpacity>
        </View>

        <View style={s.body}>
          <Text style={s.name} numberOfLines={1}>{plant.name}</Text>
          {plant.species ? (
            <Text style={s.species} numberOfLines={1}>{plant.species}</Text>
          ) : null}
          <View style={s.divider} />
          <View style={s.footer}>
            {plant.lastWatered ? (
              <View style={s.lastWateredRow}>
                <Feather name="droplet" size={11} color={colors.textSecondary} />
                <Text style={s.lastWateredText}>{plant.lastWatered}</Text>
              </View>
            ) : null}
            <View style={s.healthDot} />
          </View>
        </View>
      </TouchableOpacity>

      <PlantDetailModal
        visible={detailVisible}
        plant={plant}
        onClose={() => setDetailVisible(false)}
        onEditPress={(p) => {
          setDetailVisible(false);
          onEdit(p);
        }}
        onDelete={(p) => {
          setDetailVisible(false);
          onDelete(p);
        }}
      />

      <Modal
        visible={menuVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setMenuVisible(false)}
      >
        <TouchableWithoutFeedback onPress={() => setMenuVisible(false)}>
          <View style={s.overlay}>
            <View style={[s.dropdownWrapper, { top: menuPos.top, left: menuPos.left }]}>
              <View style={s.dropdownShadow} />
              <View style={s.dropdown}>
                <TouchableOpacity
                  style={s.dropdownItem}
                  onPress={() => { setMenuVisible(false); onEdit(plant); }}
                  activeOpacity={0.7}
                >
                  <Feather name="edit-2" size={14} color={colors.textOnSurface} />
                  <Text style={s.dropdownText}>Editar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[s.dropdownItem, s.dropdownItemDelete]}
                  onPress={() => { setMenuVisible(false); onDelete(plant); }}
                  activeOpacity={0.7}
                >
                  <Feather name="trash-2" size={14} color={colors.error} />
                  <Text style={[s.dropdownText, s.dropdownTextDelete]}>Eliminar</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  );
}