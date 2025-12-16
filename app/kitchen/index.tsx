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
      <Text style={styles.tableText}>Mesa {order.tableId}</Text>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>Estado: {order.status}</Text>
      </View>

      {order.status === "pending" && (
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => updateStatus(order.id, "preparing")}
        >
          <Text style={styles.buttonText}>perarar</Text>
        </TouchableOpacity>
      )}

      {order.status === "preparing" && (
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => updateStatus(order.id, "done")}
        >
          <Text style={styles.buttonText}>Finalizar</Text>
        </TouchableOpacity>
      )}
    </View>
  );
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}> KITCHEN</Text>
      </View>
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
    backgroundColor: "#F4F6F8",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 16,
  },
  section: {
    marginTop: 16,
    marginBottom: 8,
    fontSize: 16,
    fontWeight: "bold",
    textTransform: "capitalize",
  },
  card: {
    backgroundColor: "white",
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  tableText: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 6,
  },
  badge: {
    alignSelf: "flex-start",
    borderWidth: 1,
    borderColor: "#1F7A63",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 10,
  },
  badgeText: {
    color: "#1F7A63",
    fontSize: 12,
    fontWeight: "bold",
  },
  primaryButton: {
    backgroundColor: "#1F7A63",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 8,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
  header: {
    backgroundColor: "#1F7A63",
    paddingVertical: 16,
    alignItems: "center",
    marginBottom: 12,
  },

  headerText: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
});
