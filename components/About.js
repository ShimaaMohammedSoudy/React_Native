import { View, Text, StyleSheet } from "react-native";

function About() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}> About This App</Text>
      <Text style={styles.text}>
        This is a simple React Native app using Drawer Navigation. 
        You can browse popular movies and view their details fetched from TMDB API.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  text: { fontSize: 16, textAlign: "center", color: "gray" },
});

export default About;
