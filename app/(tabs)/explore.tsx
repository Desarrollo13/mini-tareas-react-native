import { View, Text, StyleSheet } from "react-native";

export default function ExploreScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🌟 Explora</Text>
      <Text style={styles.text}>
        Esta app fue creada en React Native con Expo Router.
      </Text>
      <Text style={styles.text}>
        Podés agregar tus tareas en la pestaña principal 📝
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  text: { fontSize: 16, textAlign: "center", marginHorizontal: 20 },
});
