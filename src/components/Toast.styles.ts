import { AppTheme } from "@/theme/designSystem";
import { StyleSheet } from "react-native";

export const IMG_WIDTH  = 160+40;
export const IMG_HEIGHT = 128+40;

export function makeToastStyles({ spacing, radius }: AppTheme) {
  return StyleSheet.create({
    container: {
      position:  "absolute",
      right:     spacing.lg,     // 16px desde la derecha
      zIndex:    9999,
    },
    image: {
      width:  IMG_WIDTH,
      height: IMG_HEIGHT,
    },
  });
}
  