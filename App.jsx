import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
} from "react-native";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [taskText, setTaskText] = useState("");

  // for adding a new task
  const addTask = () => {
    if (taskText.trim() === "") return;
    const newTask = {
      id: Date.now().toString(),
      text: taskText,
      done: false,
    };
    setTasks([...tasks, newTask]);
    setTaskText("");
  };

  // Toggle task done
  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  //Deleting a task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  
  const renderItem = ({ item }) => (
  <View
    style={[
      styles.taskItem,
      item.done && styles.taskItemDone // Add this line
    ]}
  >
    <Text
      style={[styles.taskText, item.done && styles.taskTextDone]}
      onPress={() => toggleTask(item.id)}
    >
      {item.text}
    </Text>
    <TouchableOpacity onPress={() => toggleTask(item.id)}>
      <Text style={styles.actionButton}>
        {item.done ? "Undo" : "Done"}
      </Text>
    </TouchableOpacity>
    <TouchableOpacity onPress={() => deleteTask(item.id)}>
      <Text style={[styles.actionButton, { color: "red" }]}>
        Delete
      </Text>
    </TouchableOpacity>
  </View>
);

  return (
    <View style={styles.container}>
      
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter new task"
          value={taskText}
          onChangeText={setTaskText}
        />
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={{ fontSize: 16, color: "white" }}>Add</Text>
        </TouchableOpacity>
      </View>

     
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f3f6fc",
  },
  inputRow: {
    flexDirection: "row",
    marginBottom: 16,
  },
  input: {
    flex: 1,
    backgroundColor: "#fff",
    borderColor: "#b0c4de",
    borderWidth: 1,
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    marginRight: 8,
  },
  addButton: {
    backgroundColor: "#4682b4",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    elevation: 2,
  },
  taskItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#e0e6ed",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 4,
    elevation: 2,
  },
  taskText: {
    flex: 1,
    fontSize: 17,
    color: "#222",
  },
  taskTextDone: {
    textDecorationLine: "line-through",
    color: "#a0a0a0",
  },
  actionButton: {
    marginLeft: 12,
    fontSize: 16,
    color: "#4682b4",
    fontWeight: "bold",
  },
  taskItemDone: {
    backgroundColor: "#f0f0f0",
    opacity: 0.7,
  },
});