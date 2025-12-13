import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function MenuScreen() {
  const { tableId } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Menu</Text>
      <Text>Mesa: {tableId}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
});
