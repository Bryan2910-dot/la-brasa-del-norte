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
      <Text style={styles.title}>Escanear Mesa</Text>
      <CameraView
        style={styles.camera}
        barcodeScannerSettings={{
          barcodeTypes: ["qr"],
        }}
        onBarcodeScanned={hanndleBarcodeScanned}
      />
    </View>
  );
}

const styles = StyleSheet.create({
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
