// src/hooks/useCamera.ts
import CameraService, { CaptureOptions, PhotoResult } from "@/api/services/cameraService";
import PermissionService, { PermissionStatus } from "@/api/services/permissionService";
import { CameraType, CameraView, FlashMode } from "expo-camera";
import { useCallback, useEffect, useRef, useState } from "react";

// ─── Permisos individuales — cámara y galería son independientes ──────────────
interface UseCameraReturn {
    cameraRef: React.RefObject<CameraView | null>;

    // Permisos separados
    cameraPermission: PermissionStatus;
    mediaPermission: PermissionStatus;
    isLoadingPermissions: boolean;

    // Helpers de estado
    isCameraGranted: boolean;
    isMediaGranted: boolean;

    // Solicitar permisos individualmente
    requestCameraPermission: () => Promise<void>;
    requestMediaPermission: () => Promise<void>;

    // Cámara
    facing: CameraType;
    flashMode: FlashMode;
    toggleFacing: () => void;
    toggleFlash: () => void;

    // Acciones
    takePhoto: (options?: CaptureOptions) => Promise<PhotoResult | null>;
    pickFromGallery: () => Promise<string | null>;
    saveToGallery: (uri: string) => Promise<void>;

    lastPhoto: PhotoResult | null;
    error: string | null;
}

export function useCamera(): UseCameraReturn {
    const cameraRef = useRef<CameraView>(null);

    const [cameraPermission, setCameraPermission] = useState<PermissionStatus>("undetermined");
    const [mediaPermission, setMediaPermission] = useState<PermissionStatus>("undetermined");
    const [isLoadingPermissions, setIsLoadingPermissions] = useState(false);

    const [facing, setFacing] = useState<CameraType>("back");
    const [flashMode, setFlashMode] = useState<FlashMode>("off");
    const [lastPhoto, setLastPhoto] = useState<PhotoResult | null>(null);
    const [error, setError] = useState<string | null>(null);

    // Chequear estado actual al montar (sin solicitar todavía)
    useEffect(() => {
        (async () => {
            const [cam, media] = await Promise.all([
                PermissionService.checkCameraPermission(),
                PermissionService.checkMediaLibraryPermission(),
            ]);
            setCameraPermission(cam);
            setMediaPermission(media);
        })();
    }, []);

    // ── Solicitar permisos por separado ─────────────────────────────────────────
    const requestCameraPermission = useCallback(async () => {
        setIsLoadingPermissions(true);
        setError(null);
        try {
            const status = await PermissionService.requestCameraPermission();
            setCameraPermission(status);
        } catch {
            setError("Error al solicitar permiso de cámara");
        } finally {
            setIsLoadingPermissions(false);
        }
    }, []);

    const requestMediaPermission = useCallback(async () => {
        setIsLoadingPermissions(true);
        setError(null);
        try {
            const status = await PermissionService.requestMediaLibraryPermission();
            setMediaPermission(status);
        } catch {
            setError("Error al solicitar permiso de galería");
        } finally {
            setIsLoadingPermissions(false);
        }
    }, []);

    // ── Acciones ─────────────────────────────────────────────────────────────────
    const takePhoto = useCallback(async (options: CaptureOptions = {}): Promise<PhotoResult | null> => {
        setError(null);
        try {
            const photo = await CameraService.takePhoto(
                cameraRef as React.RefObject<CameraView>,
                options
            );
            setLastPhoto(photo);
            return photo;
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error al capturar foto");
            return null;
        }
    }, []);

    const pickFromGallery = useCallback(async (): Promise<string | null> => {
        setError(null);
        try {
            return await CameraService.pickFromGallery();
        } catch {
            setError("Error al abrir galería");
            return null;
        }
    }, []);

    const saveToGallery = useCallback(async (uri: string) => {
        setError(null);
        try {
            await CameraService.saveToGallery(uri);
        } catch {
            setError("Error al guardar en galería");
        }
    }, []);

    const toggleFacing = useCallback(() => {
        setFacing((prev: CameraType) => CameraService.toggleFacing(prev));
    }, []);

    const toggleFlash = useCallback(() => {
        setFlashMode((prev: FlashMode) => CameraService.cycleFlashMode(prev));
    }, []);

    return {
        cameraRef,
        cameraPermission,
        mediaPermission,
        isLoadingPermissions,
        isCameraGranted: PermissionService.isGranted(cameraPermission),
        isMediaGranted: PermissionService.isGranted(mediaPermission),
        requestCameraPermission,
        requestMediaPermission,
        facing,
        flashMode,
        toggleFacing,
        toggleFlash,
        takePhoto,
        pickFromGallery,
        saveToGallery,
        lastPhoto,
        error,
    };
}