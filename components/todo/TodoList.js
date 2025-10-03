import React from "react";
import { FlatList } from "react-native";
import TodoItem from "./TodoItem";

function TodoList({ todos, onToggle, onEdit, onDelete }) {
  return (
    <FlatList
      data={todos}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TodoItem
          item={item}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      )}
    />
  );
}

export default TodoList;
