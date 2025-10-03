import AsyncStorage from "@react-native-async-storage/async-storage";

const StorageManager = {
  saveTodos: async (todos) => {
    try {
      await AsyncStorage.setItem("todos", JSON.stringify(todos));
    } catch (e) {
      console.log("Error saving todos:", e);
    }
  },

  loadTodos: async () => {
    try {
      const storedTodos = await AsyncStorage.getItem("todos");
      return storedTodos ? JSON.parse(storedTodos) : [];
    } catch (e) {
      console.log("Error loading todos:", e);
      return [];
    }
  },

  clearTodos: async () => {
    try {
      await AsyncStorage.removeItem("todos");
    } catch (e) {
      console.log("Error clearing todos:", e);
    }
  },
};

export default StorageManager;
