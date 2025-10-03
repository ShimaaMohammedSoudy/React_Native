import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView,Platform,StatusBar ,Linking} from "react-native";
import { FontAwesome5, AntDesign, Ionicons  } from '@expo/vector-icons';




function ProfileScreen() {

  

  const handleDownload = () => {
    
    Linking.openURL("https://drive.google.com/file/d/1VdjZlS6K_5CB9CP9Yry99h7h8dkzDCGR/view?usp=drive_link");

  };
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* Header Section */}
      <View style={styles.header}>
        <Image
          source={require("../assets/MyPhoto.jpeg")}
          style={styles.avatar}
        />
        <Text style={styles.name}>Shimaa Mohammed Soudy</Text>
        <Text style={styles.job}>Front End Developer</Text>
      </View>
        <View style={styles.socials}>
          <TouchableOpacity style={styles.socialBtn}>
            <FontAwesome5 name="facebook" size={28} color="white" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.socialBtn}>
            <FontAwesome5 name="twitter" size={28} color="white" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.socialBtn}>
            <FontAwesome5 name="instagram" size={28} color="white" />
          </TouchableOpacity>
        </View>

      {/* Info Card */}
      <View style={styles.card}>
        <Text style={styles.infoText}>Age: 23</Text>
        <Text style={styles.infoText}>Residence: Egypt</Text>
        <Text style={styles.infoText}>Freelance: Available</Text>
        <Text style={styles.infoText}>Address: ElMania</Text>
      </View>

      {/* Languages Progress */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Languages</Text>
        
        <Text style={styles.lang}>Arabic</Text>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: "100%" }]} />
        </View>

        <Text style={styles.lang}>English</Text>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: "80%" }]} />
        </View>

        <Text style={styles.lang}>French</Text>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: "60%" }]} />
        </View>
      </View>
      {/* Skills Section */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Skills</Text>

        <Text style={styles.lang}>JavaScript</Text>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: "100%" }]} />
        </View>

        <Text style={styles.lang}>React</Text>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: "80%" }]} />
        </View>

        <Text style={styles.lang}>Firbase</Text>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: "60%" }]} />
        </View>
      </View>

{/* Extra Skills */}
  <View style={styles.card}>
  <Text style={styles.sectionTitle}>Extra Skills</Text>

  <View style={styles.skillRow}>
    <FontAwesome5 name="bootstrap" size={20} color="pink" style={styles.icon} />
    <Text style={styles.extra}>Bootstrap, React-Bootstrap</Text>
  </View>

  <View style={styles.skillRow}>
    <Ionicons name="logo-react" size={20} color="pink" style={styles.icon} />
    <Text style={styles.extra}>ReactJS</Text>
  </View>

  <View style={styles.skillRow}>
    <Ionicons name="flutter" size={20} color="pink" style={styles.icon} />
    <Text style={styles.extra}>Flutter, Flutter-Awesome</Text>
  </View>

  <View style={styles.skillRow}>
    <AntDesign name="github" size={20} color="pink" style={styles.icon} />
    <Text style={styles.extra}>Git - GitHub</Text>
  </View>
</View>
 {/* Download CV Button */}
      <TouchableOpacity style={styles.button} onPress={handleDownload}>
        <Text style={styles.buttonText}>Download CV</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
container: {
  flex: 1,
  backgroundColor: "#564141ff",
  paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  paddingHorizontal: 0, 
  margin: 0,          
},

  header: {
    alignItems: "center",
    marginBottom: 20,
  },
  avatar: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 3,
    borderColor: "#fff",
    marginBottom: 15,
  },
  name: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#fff",
  },
  job: {
    fontSize: 18,
    color: "gray",
    marginTop: 5,
  },
socials: {
  flexDirection: "row",
  justifyContent: "center",
  marginVertical: 15,
},
socialBtn: {
  marginHorizontal: 10,
},
  card: {
    backgroundColor: "#1e1e1e",
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
  },
  infoText: {
    color: "#fff",
    fontSize: 16,
    marginBottom: 8,
  },
  sectionTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  lang: {
    color: "#fff",
    marginTop: 10,
  },
  progressBar: {
    height: 8,
    backgroundColor: "#333",
    borderRadius: 4,
    overflow: "hidden",
    marginTop: 5,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "pink",
  },
   extra: {
    color: "#ccc",
    marginVertical: 4,
    fontSize: 15,
  },

   button: {
    backgroundColor: "pink",
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 30,
    marginHorizontal: 60,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});

export default ProfileScreen;
