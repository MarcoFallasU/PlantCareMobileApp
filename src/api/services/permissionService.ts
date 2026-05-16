// src/api/services/permissionService.ts
import { Camera } from "expo-camera";
import * as MediaLibrary from "expo-media-library";

export type PermissionStatus = "granted" | "denied" | "undetermined";

const normalizeStatus = (granted: boolean, status: string): PermissionStatus => {
  if (granted) return "granted";
  if (status === "undetermined") return "undetermined";
  return "denied";
};

// ─── Permisos SEPARADOS — cámara y galería son independientes ─────────────────

const PermissionService = {

  // ── Cámara ──────────────────────────────────────────────────────────────────
  async checkCameraPermission(): Promise<PermissionStatus> {
    const { granted, status } = await Camera.getCameraPermissionsAsync();
    return normalizeStatus(granted, status);
  },

  async requestCameraPermission(): Promise<PermissionStatus> {
    const { granted, status } = await Camera.requestCameraPermissionsAsync();
    return normalizeStatus(granted, status);
  },

  // ── Galería ─────────────────────────────────────────────────────────────────
  async checkMediaLibraryPermission(): Promise<PermissionStatus> {
    const { granted, status } = await MediaLibrary.getPermissionsAsync();
    return normalizeStatus(granted, status);
  },

  async requestMediaLibraryPermission(): Promise<PermissionStatus> {
    const { granted, status } = await MediaLibrary.requestPermissionsAsync();
    return normalizeStatus(granted, status);
  },

  // ── Helpers ─────────────────────────────────────────────────────────────────
  isGranted: (status: PermissionStatus): boolean => status === "granted",
};

export default PermissionService;