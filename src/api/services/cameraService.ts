// src/api/services/cameraService.ts
import { CameraView, CameraType, FlashMode } from "expo-camera";
import * as MediaLibrary from "expo-media-library";
import * as ImagePicker from "expo-image-picker";
import { RefObject } from "react";

export interface PhotoResult {
  uri: string;
  width: number;
  height: number;
  base64?: string;
}

export interface CaptureOptions {
  quality?: number;
  base64?: boolean;
  skipProcessing?: boolean;
}

const CameraService = {

  async takePhoto(
    cameraRef: RefObject<CameraView>,
    options: CaptureOptions = {}
  ): Promise<PhotoResult> {
    if (!cameraRef.current) {
      throw new Error("La cámara no está disponible");
    }
    const photo = await cameraRef.current.takePictureAsync({
      quality: options.quality ?? 0.8,
      base64: options.base64 ?? false,
      skipProcessing: options.skipProcessing ?? false,
    });
    if (!photo) throw new Error("No se pudo capturar la foto");
    return {
      uri: photo.uri,
      width: photo.width,
      height: photo.height,
      base64: photo.base64,
    };
  },

  // ── Galería — permiso YA resuelto antes de llamar esto ──────────────────────
  async pickFromGallery(): Promise<string | null> {
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    });
    return res.canceled ? null : res.assets[0].uri;
  },

  async saveToGallery(uri: string): Promise<MediaLibrary.Asset> {
    return await MediaLibrary.createAssetAsync(uri);
  },

  toggleFacing(current: CameraType): CameraType {
    return current === "back" ? "front" : "back";
  },

  cycleFlashMode(current: FlashMode): FlashMode {
    const modes: FlashMode[] = ["off", "on", "auto"];
    const index = modes.indexOf(current);
    return modes[(index + 1) % modes.length];
  },
};

export default CameraService;