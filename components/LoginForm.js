import { useState } from "react";
import { Button, Modal, StyleSheet, TextInput, TouchableOpacity, View } from "react-native";
import { Text } from "react-native-paper";

function LoginForm() {

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")

  const [showPassword, setShowPassword] = useState(false)
  const [modalVisible, setModalVisible] = useState(false)

  const [errors, setErrors] = useState({
    usernameErr: "",
    passwordErr: "",
    emailErr: "",
    phoneErr: ""
  })

  const validate = () => {
    let valid = true

    // Username validation
    if (username.length < 3) {
      setErrors(prev => ({ ...prev, usernameErr: "Username must be more than 2 characters" }))
      valid = false
    } else {
      setErrors(prev => ({ ...prev, usernameErr: "" }))
    }

    // Password validation
    if (password.length < 8) {
      setErrors(prev => ({ ...prev, passwordErr: "Password must be more than 8 characters" }))
      valid = false
    } else {
      setErrors(prev => ({ ...prev, passwordErr: "" }))
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setErrors(prev => ({ ...prev, emailErr: "Email is not valid" }))
      valid = false
    } else {
      setErrors(prev => ({ ...prev, emailErr: "" }))
    }

    // Phone validation (digits only)
    const phoneRegex = /^[0-9]+$/
    if (!phoneRegex.test(phone) || phone.length == 0) {
      setErrors(prev => ({ ...prev, phoneErr: "Phone number must be digits only" }))
      valid = false
    } else {
      setErrors(prev => ({ ...prev, phoneErr: "" }))
    }

    return valid
  }

  const handleSubmit = () => {
    if (validate()) {
      setModalVisible(true)
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title} variant="headlineMedium">Login Form</Text>

      <TextInput
        value={username}
        style={styles.input}
        placeholder="Enter your username"
        onChangeText={setUsername}
      />
      <Text style={styles.errorText}>{errors.usernameErr}</Text>

      <View style={styles.passwordContainer}>
        <TextInput
          value={password}
          style={[styles.input, { flex: 1 }]}
          placeholder="Enter your password"
          secureTextEntry={!showPassword}
          onChangeText={setPassword}
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.showBtn}>
          <Text>{showPassword ? "Hide" : "Show"}</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.errorText}>{errors.passwordErr}</Text>

      <TextInput
        value={email}
        style={styles.input}
        placeholder="Enter your email"
        keyboardType="email-address"
        onChangeText={setEmail}
      />
      <Text style={styles.errorText}>{errors.emailErr}</Text>

      <TextInput
        value={phone}
        style={styles.input}
        placeholder="Enter your phone number"
        keyboardType="numeric"
        onChangeText={setPhone}
      />
      <Text style={styles.errorText}>{errors.phoneErr}</Text>

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Submit</Text>
      </TouchableOpacity>

      <Modal visible={modalVisible} transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text> Username: {username} </Text>
            <Text> Password: {password} </Text>
            <Text> Email: {email} </Text>
            <Text> Phone: {phone} </Text>
            <Button title="Close" onPress={() => setModalVisible(false)} />
          </View>
        </View>
      </Modal>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#333",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    backgroundColor: "#fff",
  },
  errorText: {
    color: "red",
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#4CAF50",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  showBtn: {
    marginLeft: 10,
    padding: 10,
    backgroundColor: "#ddd",
    borderRadius: 5,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContainer: {
    width: "80%",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 20,
    alignItems: "center",
    elevation: 5,
  },
});

export default LoginForm
