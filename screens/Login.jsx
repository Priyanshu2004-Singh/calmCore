import { StyleSheet, Text, View, ImageBackground, Image, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import React, { useState } from 'react';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// --- API Configuration ---
const API_URL = 'http://localhost:8000/api/auth/login'; 

// --- Dark Theme Custom Alert Colors (Matching your existing theme) ---
const CUSTOM_ALERT_COLORS = {
    background: '#1E1E1E',
    text: '#E0E0E0',
    success: '#A8E6CF', // Soft Mint Green
    border: 'rgba(255, 255, 255, 0.1)',
};

// ----------------------------------------------------------------------
// 🎯 Simulated Custom Alert Component/Function
// NOTE: This function navigates to the 'Main' application stack.
const showSuccessAlert = (navigation) => {
    Alert.alert(
        "Welcome Back! 🚀", 
        "You've successfully logged in to CalmCore.",
        [
            { 
                text: "Continue to Home", 
                onPress: () => navigation.replace('Main'), // 🎯 Use replace for a clean navigation stack
                style: 'default' 
            }
        ],
        { 
            cancelable: false, 
        }
    );
};
// ----------------------------------------------------------------------


const Login = ({ navigation }) => {
  
  // Form state management
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  
  // UI state management
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  // Email validation regex (Unchanged)
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Form validation (Unchanged)
  const validateForm = () => {
    const newErrors = {};
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle input changes (Unchanged)
  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  // 🎯 Handle login submission (Modified)
  const handleLogin = async () => {
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    
    try {
      const response = await axios.post(`${API_URL}`, {
        email: formData.email.toLowerCase().trim(),
        password: formData.password
      });

      if (response.data && response.data.token) { 
        // 1. Store authentication data
        await AsyncStorage.multiSet([
          ['authToken', response.data.token],
          ['userId', response.data.user.userId],
          ['anonymousUsername', response.data.user.anonymousUsername]
        ]);

        // 2. Clear form fields
        setFormData({ email: '', password: '' });
        
        // 3. Show custom success alert and navigate
        // The navigation is now handled within the alert callback
        showSuccessAlert(navigation); 
        
      } else {
        // Server responded, but login failed (e.g., success: false)
        Alert.alert('Login Failed', response.data.message || 'Invalid credentials');
      }
    } catch (error) {
      console.error('Login error:', error);
      
      let message = 'An unexpected error occurred. Please try again.';
      if (error.response) {
        // Server responded with error status (401, 500)
        message = error.response.data.message || 'Login failed: Invalid credentials or server error.';
      } else if (error.request) {
        // Request made but no response (Network down/Server offline)
        message = 'Network Error: Unable to connect to server. Check your connection or API URL.';
      }
      
      Alert.alert('Login Error', message);
      
    } finally {
      setLoading(false);
    }
  };

  // Handle forgot password (Unchanged)
  const handleForgotPassword = () => {
    if (!formData.email.trim()) {
      Alert.alert('Email Required', 'Please enter your email address first.');
      return;
    }
    
    if (!validateEmail(formData.email)) {
      Alert.alert('Invalid Email', 'Please enter a valid email address.');
      return;
    }

    Alert.alert('Password Reset', 'Password reset functionality will be implemented soon.');
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#121212' }}> 
      <ImageBackground
        source={require('../assets/images/loginBg.jpg')}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        <View style={styles.overlay}>
          <View style={styles.header}>
            <Image
              source={require('../assets/images/logo.png')}
              style={styles.logo}
              resizeMode="cover"
            />
            {/* TEXT RENDERED */}
            <Text style={styles.title}>Welcome to CalmCore</Text>
          </View>

          <View style={styles.formContainer}>
            {/* Email Input */}
            {/* TEXT RENDERED */}
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={[styles.input, errors.email && styles.inputError]}
              placeholder="Enter your email"
              placeholderTextColor="#AAB7B8"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              value={formData.email}
              onChangeText={(value) => handleInputChange('email', value)}
              editable={!loading}
            />
            {/* TEXT RENDERED */}
            {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

            {/* Password Input */}
            {/* TEXT RENDERED */}
            <Text style={styles.label}>Password</Text>
            <View style={styles.passwordContainer}>
              <TextInput
                style={[styles.input, styles.passwordInput, errors.password && styles.inputError]}
                placeholder="Enter your password"
                placeholderTextColor="#AAB7B8"
                secureTextEntry={!showPassword}
                value={formData.password}
                onChangeText={(value) => handleInputChange('password', value)}
                editable={!loading}
              />
              <TouchableOpacity
                style={styles.eyeButton}
                onPress={() => setShowPassword(!showPassword)}
                disabled={loading}
              >
                {/* TEXT RENDERED */}
                <Text style={styles.eyeText}>{showPassword ? '🙈' : '👁️'}</Text>
              </TouchableOpacity>
            </View>
            {/* TEXT RENDERED */}
            {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}
            
            <TouchableOpacity 
              style={styles.forgotPasswordButton} 
              onPress={handleForgotPassword}
              disabled={loading}
            >
              {/* TEXT RENDERED */}
              <Text style={styles.forgotPasswordText}>Forgot your password?</Text>
            </TouchableOpacity>

            {/* Login Button */}
            <TouchableOpacity 
              style={[styles.button, loading && styles.buttonDisabled]} 
              onPress={handleLogin}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator size="small" color="#FFFFFF" />
              ) : (
                /* TEXT RENDERED */
                <Text style={styles.buttonText}>Login</Text>
              )}
            </TouchableOpacity>
            
            {/* Register Link */}
            <View style={styles.registerContainer}>
              {/* TEXT RENDERED */}
              <Text style={styles.registerText}>Don't have an account? </Text>
              <TouchableOpacity 
                onPress={() => navigation.navigate('Register')}
                disabled={loading}
              > 
                {/* TEXT RENDERED */}
                <Text style={styles.registerLink}>Register</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    justifyContent: 'center',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    alignItems: 'center',
    paddingTop: 80,
    paddingHorizontal: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    width: 350,
    height: 150,
    marginBottom: 20,
    marginTop: 70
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
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    height: 50,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#F5F5F5',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: 'rgba(0, 0, 0, 0.4)',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  inputError: {
    borderColor: '#E74C3C',
    borderWidth: 1,
  },
  passwordContainer: {
    position: 'relative',
  },
  passwordInput: {
    paddingRight: 50,
  },
  eyeButton: {
    position: 'absolute',
    right: 15,
    top: 12,
    padding: 5,
  },
  eyeText: {
    fontSize: 18,
  },
  errorText: {
    color: '#E74C3C',
    fontSize: 12,
    marginTop: 5,
    marginLeft: 5,
  },
  forgotPasswordButton: {
    alignSelf: 'flex-end',
    marginTop: 10,
    marginBottom: 30,
  },
  forgotPasswordText: {
    fontSize: 14,
    color: '#95A5A6',
  },
  button: {
    backgroundColor: '#3498DB',
    width: '100%',
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#3498DB',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
    minHeight: 56,
  },
  buttonDisabled: {
    backgroundColor: '#95A5A6',
    shadowOpacity: 0,
    elevation: 0,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  registerText: {
    fontSize: 14,
    color: '#95A5A6',
  },
  registerLink: {
    fontSize: 14,
    color: '#3498DB',
    fontWeight: '600',
  },
});