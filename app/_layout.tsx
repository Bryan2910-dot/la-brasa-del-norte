import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="scan" options={{ title: "Escanear Mesa" }} />
      <Stack.Screen name="menu" options={{ title: "Menu" }} />
      <Stack.Screen name="kitchen" options={{ title: "cocina" }} />
      <Stack.Screen
        name="waiter/scan"
        options={{ title: "Mozo - Escanear mesa" }}
      />
      <Stack.Screen name="waiter/table" options={{ title: "Mesa" }} />
    </Stack>
  );
}
