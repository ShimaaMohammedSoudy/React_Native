import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Button } from "react-native";
import AddTodo from "./AddTodo";
import TodoList from "./TodoList";
import StorageManager from "./StorageManager";

function TodoApp() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const stored = await StorageManager.loadTodos();
    setTodos(stored);
  };

  const saveData = (newTodos) => {
    setTodos(newTodos);
    StorageManager.saveTodos(newTodos);
  };

  const handleAddTodo = () => {
    if (task.trim().length === 0) {
      alert("Task cannot be empty!");
      return;
    }

    let newTodos;
    if (editId) {
      newTodos = todos.map((t) =>
        t.id === editId ? { ...t, text: task } : t
      );
      setEditId(null);
    } else {
      newTodos = [
        ...todos,
        { id: Date.now().toString(), text: task, completed: false },
      ];
    }

    saveData(newTodos);
    setTask("");
  };

  const handleDeleteTodo = (id) => {
    const newTodos = todos.filter((t) => t.id !== id);
    saveData(newTodos);
  };

  const handleEditTodo = (item) => {
    setTask(item.text);
    setEditId(item.id);
  };

  const toggleComplete = (id) => {
    const newTodos = todos.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    saveData(newTodos);
  };

  const clearAll = async () => {
    await StorageManager.clearTodos();
    setTodos([]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Todo App </Text>
      <AddTodo task={task} setTask={setTask} onSubmit={handleAddTodo} editId={editId} />
      <TodoList todos={todos} onToggle={toggleComplete} onEdit={handleEditTodo} onDelete={handleDeleteTodo} />
      <Button title="Clear All" onPress={clearAll} color="red" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
});

export default TodoApp;
