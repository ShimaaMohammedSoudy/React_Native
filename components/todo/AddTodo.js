import React from "react";
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from "react-native";

function AddTodo({ task, setTask, onSubmit, editId }) {
  return (
    <View style={styles.inputContainer}>
      <TextInput
        style={styles.input}
        placeholder="Enter a task"
        value={task}
        onChangeText={setTask}
      />
      <TouchableOpacity style={styles.addBtn} onPress={onSubmit}>
        <Text style={styles.addBtnText}>{editId ? "Update" : "Add"}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: "row",
    marginBottom: 15,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    backgroundColor: "#fff",
  },
  addBtn: {
    marginLeft: 10,
    backgroundColor: "#4CAF50",
    borderRadius: 8,
    justifyContent: "center",
    paddingHorizontal: 15,
  },
  addBtnText: {
    color: "#fff",
    fontWeight: "bold",
  },
});

export default AddTodo;
