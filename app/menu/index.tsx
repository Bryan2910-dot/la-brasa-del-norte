import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Button, FlatList, Image, StyleSheet, Text, View } from "react-native";
import menuData from "../../data/menu.json";

type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: Image;
};

export default function MenuScreen() {
  const { tableId } = useLocalSearchParams();
  const [order, setOrder] = useState<Record<string, number>>({});
  const [confirmed, setConfirmed] = useState(false);

  const addItem = (id: string) => {
    setOrder((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  const removeItem = (id: string) => {
    setOrder((prev) => {
      if (!prev[id]) return prev;
      const update = { ...prev };
      update[id] -= 1;
      if (update[id] === 0) {
        delete update[id];
      }
      return update;
    });
  };

  if (confirmed) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Menu</Text>
        <Text>Pedido enviado</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Menu - Mesa {tableId}</Text>

      <FlatList
        data={menuData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text>{item.description}</Text>
            <Text>S/ {item.price.toFixed(2)}</Text>
            <View style={styles.actions}>
              <Button title="-" onPress={() => removeItem(item.id)} />
              <Text style={styles.qty}>{order[item.id] || 0}</Text>
              <Button title="+" onPress={() => addItem(item.id)} />
            </View>
          </View>
        )}
      />
      <Button title="confirmar pedido" onPress={() => setConfirmed(true)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  card: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 6,
  },
  name: {
    fontWeight: "bold",
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
  },
  qty: {
    marginHorizontal: 10,
  },
});
