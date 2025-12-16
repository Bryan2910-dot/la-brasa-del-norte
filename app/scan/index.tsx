import { CameraView, useCameraPermissions } from "expo-camera";
import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function ScanScreen() {
  const router = useRouter();

  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>
          Necesitamos permisos para usar la camara
        </Text>
        <Text style={styles.link} onPress={requestPermission}>
          Dar permiso
        </Text>
      </View>
    );
  }
  const hanndleBarcodeScanned = ({ data }: { data: string }) => {
    if (scanned) return;

    setScanned(true);
    router.push(`/menu?tableId=${data}`);
  };

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        barcodeScannerSettings={{
          barcodeTypes: ["qr"],
        }}
        onBarcodeScanned={hanndleBarcodeScanned}
      />
      <View style={styles.header}>
        <Text style={styles.headerText}>LA BRASA DEL NORTE</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    position: "absolute",
    top: 0,
    width: "100%",
    paddingTop: 50,
    paddingBottom: 16,
    backgroundColor: "rgba(31, 122, 99, 0.95)",
    alignItems: "center",
  },
  headerText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  container: {
    flex: 1,
  },
  title: {
    textAlign: "center",
    fontSize: 18,
    marginVertical: 18,
    fontWeight: "bold",
  },
  camera: {
    flex: 1,
  },
  text: {
    textAlign: "center",
    marginTop: 20,
  },
  link: {
    textAlign: "center",
    marginTop: 10,
    color: "blue",
  },
});
