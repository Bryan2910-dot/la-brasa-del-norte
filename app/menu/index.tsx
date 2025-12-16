import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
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

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <MaterialCommunityIcons name="fire" size={24} color="white" />

        <View>
          <Text style={styles.headerTitle}>LA BRASA DEL NORTE</Text>
          <Text style={styles.headerSubtitle}>Mesa {tableId}</Text>
        </View>

        <Ionicons name="cart-outline" size={24} color="white" />
      </View>

      <FlatList
        data={menuData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.description}>{item.description}</Text>

            <View style={styles.priceRow}>
              <Text style={styles.price}>S/ {item.price.toFixed(2)}</Text>

              {order[item.id] && (
                <View style={styles.qtyBadge}>
                  <Text style={styles.qtyText}>{order[item.id]}</Text>
                </View>
              )}
            </View>
            <TouchableOpacity
              style={styles.addButton}
              onPress={() => addItem(item.id)}
            >
              <Text style={styles.addButtonText}>Agregar</Text>
            </TouchableOpacity>
          </View>
        )}
      />
      <TouchableOpacity
        style={styles.confirmarButton}
        onPress={() => {
          Alert.alert(
            "Pedido enviado",
            "Tu pedido fue enviado a cocina correctamente",
            [{ text: "OK" }]
          );
          setOrder({});
        }}
      >
        <Text style={styles.confirmText}>confirmar pedido</Text>
      </TouchableOpacity>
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
    backgroundColor: "white",
    padding: 12,
    marginBottom: 12,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  name: {
    fontWeight: "bold",
  },
  confirmarButton: {
    backgroundColor: "#1F7A63",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 12,
  },
  confirmText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  description: {
    fontSize: 13,
    color: "#555",
    marginBottom: 8,
  },

  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  price: {
    fontSize: 15,
    fontWeight: "bold",
  },

  qtyBadge: {
    backgroundColor: "#1F7A63",
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },

  qtyText: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
  },
  addButton: {
    backgroundColor: "#1F7A63",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignSelf: "flex-end",
    marginTop: 12,
  },

  addButtonText: {
    color: "white",
    fontWeight: "bold",
  },
  header: {
    backgroundColor: "#1F7A63",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 16,
  },

  headerTitle: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },

  headerSubtitle: {
    color: "white",
    fontSize: 12,
    textAlign: "center",
  },
});
