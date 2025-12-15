import { CameraView, useCameraPermissions } from "expo-camera";
import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function waiterScanScreen() {
  const router = useRouter();
  const [permission, requestPermission] = useCameraPermissions();
  const [scaneed, setScanned] = useState(false);

  if (!permission?.granted) {
    return (
      <View style={styles.center}>
        <Text>permiso de camara requerido</Text>
        <Text style={styles.link} onPress={requestPermission}>
          dar permiso
        </Text>
      </View>
    );
  }

  const onScan = ({ data }: { data: string }) => {
    if (scaneed) return;
    setScanned(true);
    router.push(`/waiter/table?tableId=${data}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Escanear mesa (mozo)</Text>
      <CameraView
        style={styles.camera}
        barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
        onBarcodeScanned={onScan}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  title: {
    textAlign: "center",
    marginVertical: 10,
    fontWeight: "bold",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  link: {
    color: "blue",
    marginTop: 10,
  },
});
