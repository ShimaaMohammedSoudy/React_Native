import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

function TodoItem({ item, onToggle, onEdit, onDelete }) {
  return (
    <View style={styles.todoItem}>
      <Text
        style={[
          styles.todoText,
          item.completed && { textDecorationLine: "line-through", color: "gray" },
        ]}
      >
        {item.text}
      </Text>

      <View style={styles.actions}>

        <TouchableOpacity onPress={() => onEdit(item)}>
          <Text style={styles.editBtn}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => onDelete(item.id)}>
          <Text style={styles.deleteBtn}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  todoItem: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  todoText: {
    fontSize: 16,
  },
  actions: {
    flexDirection: "row",
  },
  completeBtn: {
    color: "green",
    marginRight: 10,
  },
  editBtn: {
    color: "blue",
    marginRight: 10,
  },
  deleteBtn: {
    color: "red",
  },
});

export default TodoItem;
