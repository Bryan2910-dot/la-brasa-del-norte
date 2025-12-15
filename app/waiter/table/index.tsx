import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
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

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mesa {tableNumber}</Text>

      <Text>Estado: {currentTable?.status}</Text>

      <Text style={styles.section}>Ultimo pedido:</Text>
      {lastOrder ? (
        lastOrder.items.map((items) => (
          <Text key={items.id}>
            {items.id} x {items.qty}
          </Text>
        ))
      ) : (
        <Text>No hay pedidos</Text>
      )}
      <Button title="cerrar mesa" onPress={closeTable} />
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
  },
  section: {
    marginTop: 10,
    fontWeight: "bold",
  },
});
