import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ordersData from "../../data/orders.json";

type Order = {
  id: string;
  tableId: number;
  items: { id: string; qty: number }[];
  status: "pending" | "preparing" | "done";
  timestamp: number;
};

export default function kitchenScreen() {
  const [orders, setOrders] = useState<Order[]>(ordersData as Order[]);
  const updateStatus = (id: string, newStatus: Order["status"]) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === id ? { ...order, status: newStatus } : order
      )
    );
  };

  const renderOrder = (order: Order) => (
    <View style={styles.card}>
      <Text>Mesa {order.tableId}</Text>
      <Text>Estado: {order.status}</Text>

      {order.status === "pending" && (
        <TouchableOpacity
          style={styles.button}
          onPress={() => updateStatus(order.id, "preparing")}
        >
          <Text>perarar</Text>
        </TouchableOpacity>
      )}

      {order.status === "preparing" && (
        <TouchableOpacity
          style={styles.button}
          onPress={() => updateStatus(order.id, "done")}
        >
          <Text>Finalizar</Text>
        </TouchableOpacity>
      )}
    </View>
  );
  return (
    <View style={styles.container}>
      <Text style={styles.title}> Cocina</Text>

      <Text style={styles.section}>Pendientes</Text>
      {orders.filter((o) => o.status === "pending").map(renderOrder)}
      <Text style={styles.section}>Preparando</Text>
      {orders.filter((o) => o.status === "preparing").map(renderOrder)}
      <Text style={styles.section}>Listos</Text>
      {orders.filter((o) => o.status === "done").map(renderOrder)}
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
  section: {
    marginTop: 15,
    fontWeight: "bold",
  },
  card: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginTop: 5,
    borderRadius: 6,
  },
  button: {
    marginTop: 5,
    backgroundColor: "#eee",
    padding: 6,
    alignItems: "center",
  },
});
