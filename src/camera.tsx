import { useCamera } from '@/services/useCamera';
import { CameraView } from 'expo-camera';
import { useRouter } from 'expo-router';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function CameraScreen() {
  const router = useRouter();
  const {
    cameraRef,
    isPermissionGranted,
    isLoadingPermissions,
    facing,
    flashMode,
    takePhoto,
    toggleFacing,
    toggleFlash,
    error,
  } = useCamera();

  if (isLoadingPermissions) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
        <Text>Cargando permisos...</Text>
      </View>
    );
  }

  if (!isPermissionGranted) {
    return (
      <View style={styles.centered}>
        <Text>No tienes permisos para usar la cámara</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <CameraView
        ref={cameraRef}
        style={{ flex: 1 }}
        facing={facing}
        flash={flashMode}
      />

      {/* Controles */}
      <View style={styles.controls}>
        <TouchableOpacity onPress={toggleFlash} style={styles.btn}>
          <Text style={styles.btnText}>
            {flashMode === 'off' ? '🔦 Off' : flashMode === 'on' ? '🔦 On' : '🔦 Auto'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => takePhoto()} style={styles.captureBtn} />

        <TouchableOpacity onPress={toggleFacing} style={styles.btn}>
          <Text style={styles.btnText}>🔄 Rotar</Text>
        </TouchableOpacity>
      </View>

      {/* Botón volver */}
      <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
        <Text style={styles.btnText}>← Volver</Text>
      </TouchableOpacity>

      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 },
  controls: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  btn: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 12,
    borderRadius: 50,
  },
  btnText: { color: 'white', fontSize: 14 },
  captureBtn: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'white',
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  backBtn: {
    position: 'absolute',
    top: 50,
    left: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 10,
    borderRadius: 20,
  },
  error: {
    position: 'absolute',
    bottom: 120,
    alignSelf: 'center',
    color: 'red',
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 8,
    borderRadius: 8,
  },
});