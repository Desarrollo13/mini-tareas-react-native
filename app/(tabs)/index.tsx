import React, { useState } from "react";
import { View, Text, TextInput, Button, FlatList, StyleSheet, useColorScheme } from "react-native";

export default function IndexScreen() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<string[]>([]);
  const colorScheme = useColorScheme(); // Detecta si está en modo oscuro o claro

  const addTask = () => {
    if (task.trim() !== "") {
      setTasks((prev) => [...prev, task]);
      setTask("");
    }
  };

  const deleteTask = (index: number) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  const isDark = colorScheme === "dark";

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDark ? "#121212" : "#f5f5f5" },
      ]}
    >
      <Text style={[styles.title, { color: isDark ? "#fff" : "#000" }]}>
        📝 Mis Tareas
      </Text>

      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: isDark ? "#1e1e1e" : "#fff",
            color: isDark ? "#fff" : "#000",
            borderColor: isDark ? "#555" : "#ccc",
          },
        ]}
        placeholder="Escribí una tarea..."
        placeholderTextColor={isDark ? "#aaa" : "#888"}
        value={task}
        onChangeText={setTask}
      />

      <View style={styles.buttonContainer}>
        <Button title="Agregar tarea" onPress={addTask} />
      </View>

      {tasks.length === 0 ? (
        <Text style={[styles.emptyText, { color: isDark ? "#ccc" : "#666" }]}>
          No hay tareas todavía.
        </Text>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item, index }) => (
            <View
              style={[
                styles.taskItem,
                { backgroundColor: isDark ? "#1e1e1e" : "#fff" },
              ]}
            >
              <Text style={{ color: isDark ? "#fff" : "#000", flex: 1 }}>
                • {item}
              </Text>
              <Button title="🗑️" onPress={() => deleteTask(index)} />
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 40 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 15, textAlign: "center" },
  input: {
    borderWidth: 1,
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  buttonContainer: { marginBottom: 15 },
  taskItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    marginBottom: 5,
    borderRadius: 8,
    elevation: 1,
  },
  emptyText: { textAlign: "center", marginTop: 20, fontSize: 16 },
});
