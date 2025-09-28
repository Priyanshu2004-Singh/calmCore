import { StyleSheet, Text, View, ImageBackground, Image, TextInput, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import React, { useState } from 'react'; // Import useState
import axios from 'axios'; // Import Axios

// --- API Configuration ---
const API_URL = 'http://localhost:8000/api/auth/register'; // Ensure this matches your backend route

const Register = ({ navigation }) => {
  // State management for form fields and UI feedback
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleRegister = async () => {
    // Basic Frontend Validation
    if (!fullName || !email || !password) {
      Alert.alert("Missing Fields", "Please fill in all fields to create your account.");
      return;
    }

    if (password.length < 6) {
        Alert.alert("Weak Password", "Password must be at least 6 characters long.");
        return;
    }
    
    // Simple Email Validation (can be more complex with regex)
    if (!email.includes('@')) {
        Alert.alert("Invalid Email", "Please enter a valid email address.");
        return;
    }

    setLoading(true);
    setError(null);
    
    try {
      // 🎯 Send registration data to the backend API
      const response = await axios.post(API_URL, {
        email: email.trim(),
        password: password,
        // Note: FullName is generally stored in a profile table, but the backend 
        // logic provided earlier only handled email/password for the `users` table.
      });

      if (response.status === 201) {
        // Successful registration, navigate to Login or the main app screen
        Alert.alert("Success! 🎉", response.data.message || "Registration successful! You can now log in.");
        
        // Use replace to prevent going back to the register screen after success
        navigation.replace('Login'); 
      }
      
    } catch (err) {
      const errorMessage = err.response?.data?.message || "Registration failed. Please try again.";
      setError(errorMessage);
      Alert.alert("Registration Failed", errorMessage);
      console.error("Registration Error:", err);
      
    } finally {
      setLoading(false);
    }
  };

  return (
    <ImageBackground
      source={require('../assets/images/registerBg.jpg')} 
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      <ScrollView contentContainerStyle={styles.scrollContentContainer} keyboardShouldPersistTaps="handled">
        <View style={styles.overlay}>
          <View style={styles.header}>
            <Image
              source={require('../assets/images/register1.png')} 
              style={styles.logo}
              resizeMode="cover"
            />
            <Text style={styles.title}>Create Your Anonymous Account</Text>
          </View>

          <View style={styles.formContainer}>
            
            {/* Full Name (For personalization, though community is anonymous) */}
            <Text style={styles.label}>Full Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your full name"
              placeholderTextColor="#AAB7B8"
              autoCapitalize="words"
              value={fullName}
              onChangeText={setFullName}
              editable={!loading}
            />

            {/* Email */}
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor="#AAB7B8"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
              editable={!loading}
            />

            {/* Password */}
            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Create a password (min. 6 chars)"
              placeholderTextColor="#AAB7B8"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              editable={!loading}
            />
            
            {/* Error Message Display */}
            {error && <Text style={styles.errorText}>{error}</Text>}

            {/* Register Button */}
            <TouchableOpacity 
              style={[styles.button, loading && styles.buttonDisabled]} 
              onPress={handleRegister}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" size="small" />
              ) : (
                <Text style={styles.buttonText}>Register</Text>
              )}
            </TouchableOpacity>
            
            {/* Log In Link */}
            <View style={styles.loginContainer}>
              <Text style={styles.loginText}>Already have an account? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Login')} disabled={loading}>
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

// --- STYLES ---

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
  },
  scrollContentContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingBottom: 40, // Ensure space at the bottom for scrolling
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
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
    color: '#F5F5F5',
  },
  formContainer: {
    width: '100%',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#E0E0E0',
    marginBottom: 8,
    marginTop: 20,
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    height: 50,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#F5F5F5',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    shadowColor: 'rgba(0, 0, 0, 0.4)',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  errorText: {
    color: '#FF8A80', // Soft red for errors
    textAlign: 'center',
    marginTop: 15,
    fontSize: 14,
    fontWeight: '500',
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
  buttonDisabled: {
    backgroundColor: 'rgba(52, 152, 219, 0.6)', // Muted color when loading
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