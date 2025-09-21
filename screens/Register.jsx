import { StyleSheet, Text, View, ImageBackground, Image, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import React from 'react';

const Register = ({ navigation }) => {
  // You would typically manage form field state here, for example:
  // const [fullName, setFullName] = React.useState('');
  // const [email, setEmail] = React.useState('');
  // const [password, setPassword] = React.useState('');

  const handleRegister = () => {
    // Implement your registration logic here
    console.log("Register button pressed!");
    // Example: After successful registration, navigate to 'Login' or 'Main'
    // navigation.navigate('Login');
  };

  return (
    <ImageBackground
      source={require('../assets/images/registerBg.jpg')} // Make sure your image file is at this path
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      <ScrollView contentContainerStyle={styles.scrollContentContainer} keyboardShouldPersistTaps="handled">
        <View style={styles.overlay}>
          <View style={styles.header}>
            <Image
              source={require('../assets/images/register1.png')} // Update this path to your actual logo for the register page
              style={styles.logo}
              resizeMode="cover"
            />
            <Text style={styles.title}>Create Your Account</Text>
          </View>

          <View style={styles.formContainer}>
            <Text style={styles.label}>Full Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your full name"
              placeholderTextColor="#AAB7B8"
              autoCapitalize="words"
              // value={fullName}
              // onChangeText={setFullName}
            />

            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor="#AAB7B8"
              keyboardType="email-address"
              autoCapitalize="none"
              // value={email}
              // onChangeText={setEmail}
            />

            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Create a password"
              placeholderTextColor="#AAB7B8"
              secureTextEntry
              // value={password}
              // onChangeText={setPassword}
            />
            
            <TouchableOpacity style={styles.button} onPress={handleRegister}>
              <Text style={styles.buttonText}>Register</Text>
            </TouchableOpacity>
            
            <View style={styles.loginContainer}>
              <Text style={styles.loginText}>Already have an account? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text style={styles.loginLink}>Log In</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </ImageBackground>
  );
};

export default Register;

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
  },
  scrollContentContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.1)', // Semi-transparent dark overlay for readability
    alignItems: 'center',
    paddingTop: 40,
    paddingHorizontal: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    width: 350,
    height: 280,
    marginBottom: 20,
    marginTop : 20
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    color: '#F5F5F5', // Light color for dark background
  },
  formContainer: {
    width: '100%',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#E0E0E0', // Light color for dark background
    marginBottom: 8,
    marginTop: 20,
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)', // Semi-transparent input fields
    height: 50,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#F5F5F5', // Light text input
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)', // Lighter border
    shadowColor: 'rgba(0, 0, 0, 0.4)',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  button: {
    backgroundColor: '#3498DB',
    width: '100%',
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: 'center',
    shadowColor: '#3498DB',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
    marginTop: 30,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
    marginBottom: 40,
  },
  loginText: {
    fontSize: 14,
    color: '#95A5A6',
  },
  loginLink: {
    fontSize: 14,
    color: '#3498DB',
    fontWeight: '600',
  },
});