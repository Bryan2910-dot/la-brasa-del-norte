import { CameraView, useCameraPermissions } from "expo-camera";
import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function waiterScanScreen() {
  const router = useRouter();
  const [permission, requestPermission] = useCameraPermissions();
  const [scaneed, setScanned] = useState(false);

  if (!permission) {
    return <View />;
  }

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
    router.push(`/waiter/table?tableId=3`);
  };

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
        onBarcodeScanned={onScan}
      />
      <View style={styles.header}>
        <Text style={styles.headerText}>LA BRASA DEL NORTE</Text>
        <Text style={styles.subHeader}>Escanear mesa(mozo)</Text>
      </View>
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
  header: {
    position: "absolute",
    top: 0,
    width: "100%",
    paddingTop: 50,
    paddingBottom: 12,
    backgroundColor: "rgba(31, 122, 99, 0.95)",
    alignItems: "center",
  },
  headerText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  subHeader: {
    color: "white",
    fontSize: 14,
    marginTop: 4,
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
