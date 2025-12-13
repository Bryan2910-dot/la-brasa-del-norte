import { useRouter } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

export default function ScanScreen() {
  const router = useRouter();

  const handleFakeScan = () => {
    router.push("/menu?tableId=3");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Escanear Mesa</Text>
      <Text>Aqui ira el escanear QR</Text>
      <Button
        title="simular escaneo (mesa 3)"
        onPress={handleFakeScan}
      ></Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
});
