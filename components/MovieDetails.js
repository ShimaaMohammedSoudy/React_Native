import React, { useEffect, useState } from "react";
import { View, Image, ScrollView, StyleSheet, Text, Button } from "react-native";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { addFavorite, removeFavorite } from "./favoritesSlice";

function MovieDetails({ route }) {
  const { id } = route.params;
  const [movie, setMovie] = useState(null);
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites);
  const isFavorite = favorites.some((m) => m.id === id);

  useEffect(() => {
    axios
      .get(
        `https://api.themoviedb.org/3/movie/${id}?api_key=aa6fc65fcedb7431af3ac2fbe6484cd0&language=en-US`
      )
      .then((res) => setMovie(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  if (!movie) return <Text style={{ padding: 20 }}>Loading...</Text>;

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}` }}
        style={styles.poster}
      />
      <Text style={styles.title}>{movie.title}</Text>
      <Text style={styles.overview}>{movie.overview}</Text>
      <Text style={styles.info}>Release Date: {movie.release_date}</Text>
      <Text style={styles.info}>Rating: {movie.vote_average}</Text>

      <Button
        title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
        onPress={() =>
          isFavorite
            ? dispatch(removeFavorite(movie.id))
            : dispatch(addFavorite(movie))
        }
      />
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
     flex: 1,
     padding: 15,
     backgroundColor: "#fff" },
  poster: {
     width: "100%",
      height: 400,
       borderRadius: 10, 
       marginBottom: 15
     },
  title: { 
    fontSize: 22,
     fontWeight: "bold",
      marginBottom: 10 },
  overview: { 
    marginBottom: 15,
     fontSize: 16,
     lineHeight: 22 },
  info: { 
    fontSize: 14,
     marginBottom: 5,
     color: "gray" },
});

export default MovieDetails;
