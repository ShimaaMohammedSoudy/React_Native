import { View, FlatList, StyleSheet } from "react-native";
import { useSelector } from "react-redux";
import MovieCard from "./MovieCard";

function FavoritesScreen({ navigation }) {
  const favorites = useSelector((state) => state.favorites);

  return (
    <View style={styles.container}>
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <MovieCard
            movie={item}
            onPress={() =>
              navigation.navigate("Movie Details", { id: item.id })
            }
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: "#fff",
  },
});

export default FavoritesScreen;
