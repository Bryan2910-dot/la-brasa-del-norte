import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ordersData from "../../../data/orders.json";
import tablesData from "../../../data/tables.json";

type Table = {
  id: number;
  status: string;
};

export default function tableScreen() {
  const { tableId } = useLocalSearchParams();
  const tableNumber = Number(tableId);

  const [tables, setTables] = useState<Table[]>(tablesData);
  const lastOrder = ordersData
    .filter((o) => o.tableId === tableNumber)
    .slice(-1)[0];

  const closeTable = () => {
    setTables((prev) =>
      prev.map((t) =>
        t.id === tableNumber ? { ...t, status: "available" } : t
      )
    );
  };

  const currentTable = tables.find((t) => t.id === tableNumber);
  const orderStatusMap: Record<string, string> = {
    pending: "Pendiente",
    preparing: "En preparación",
    done: "Acabado",
  };
  const getMinutes = (timestamp: number) => {
    const now = Date.now();
    return Math.floor((now - timestamp) / 60000);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Mesa {tableNumber}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Estado del pedido</Text>

        {lastOrder ? (
          <>
            <Text style={styles.status}>
              {orderStatusMap[lastOrder.status]}
            </Text>

            <Text style={styles.time}>
              Tiempo: {getMinutes(lastOrder.timestamp)} min
            </Text>
          </>
        ) : (
          <Text>No hay pedidos</Text>
        )}
      </View>
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Ultimo pedido:</Text>
        {lastOrder ? (
          lastOrder.items.map((items) => (
            <Text key={items.id} style={styles.itemText}>
              {items.id} x {items.qty}
            </Text>
          ))
        ) : (
          <Text>No hay pedidos</Text>
        )}
      </View>

      <TouchableOpacity style={styles.closeButton} onPress={closeTable}>
        <Text style={styles.closeButtonText}>Cerrar mesa</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#F4F6F8",
  },
  card: {
    backgroundColor: "white",
    padding: 14,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
  },
  itemText: {
    fontSize: 14,
    marginBottom: 4,
  },
  status: {
    fontSize: 14,
    fontWeight: "600",
    textTransform: "capitalize",
  },
  closeButton: {
    backgroundColor: "#1F7A63",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: "auto",
  },
  closeButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  time: {
    fontSize: 13,
    color: "#555",
    marginTop: 4,
  },
  header: {
    backgroundColor: "#1F7A63",
    paddingTop: 50,
    paddingBottom: 16,
    alignItems: "center",
    marginBottom: 16,
  },

  headerText: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
});
