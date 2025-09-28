import { StyleSheet, Text, View, ImageBackground, TouchableOpacity, ActivityIndicator } from 'react-native';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Welcome = ({ navigation }) => {
  const [quote, setQuote] = useState('...');
  const [loading, setLoading] = useState(true);
  const [checkingAuth, setCheckingAuth] = useState(true);

  const fetchQuote = async () => {
    try {
      //if one phone use 10.0.2.2:8000
      const response = await axios.post("http://localhost:8000/api/randomQuote");
      setQuote(response.data.quote);
    } catch (error) {
      console.error("Error fetching quote:", error);
      setQuote("Failed to load quote. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  //! Testing api
  const testAPI = async () => {
  try {
    console.log('Testing API connection to localhost:8000...');
    const response = await fetch('http://localhost:8000');
    console.log('API Response Status:', response.status);
    const text = await response.text();
    console.log('API Response Text:', text);
  } catch (error) {
    console.error('API Test Failed - Error:', error.message);
    console.error('Full Error Object:', error);
  }
};


  // Check if user is authenticated
  const checkAuthStatus = async () => {
    try {
      // Check for stored authentication data
      const token = await AsyncStorage.getItem('authToken');
      const userId = await AsyncStorage.getItem('userId');
      const userData = await AsyncStorage.getItem('userData');
      
      // If user has valid authentication data, redirect to Home
      if (token && (userId || userData)) {
        console.log('User is authenticated, redirecting to Home');
        navigation.replace('Main'); // Use replace to prevent going back to Welcome screen
        return true; // User is authenticated
      }
      console.log("Not authanticated")
      return false; // User is not authenticated
    } catch (error) {
      console.error("Error checking auth status:", error);
      return false;
    } finally {
      setCheckingAuth(false);
    }
  };

  useEffect(() => {
    testAPI();
    let isMounted = true; // Flag to prevent state updates if component is unmounted

    const initializeApp = async () => {
      const isAuthenticated = await checkAuthStatus();
      
      // Only fetch quote if user is not authenticated and component is still mounted
      if (!isAuthenticated && isMounted) {
        await fetchQuote();
      }
    };
    
    initializeApp();

    // Cleanup function to prevent memory leaks
    return () => {
      isMounted = false;
    };
  }, []);

  // Show loading spinner while checking authentication
  if (checkingAuth) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#3498DB" />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <ImageBackground
      source={require('../assets/images/welcome.png')} // Make sure this path is correct
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      <View style={styles.container}>
        {/* This View groups the title and subtitle together */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>Welcome to CalmCore</Text>
          {loading ? (
            <ActivityIndicator size="large" color="#FFFFFF" />
          ) : (
            <Text style={styles.subtitle}>
              {quote}
            </Text>
          )}
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};

export default Welcome;

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    // No explicit justifyContent here, as the inner container handles positioning
  },
  container: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Dark overlay for better text readability
    justifyContent: 'flex-end', // Aligns content to the bottom
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 24,
  },
  textContainer: {
    flex: 1, // Allows the text container to take available space
    justifyContent: 'flex-end', // Pushes its own children (title, subtitle) to its bottom
    alignItems: 'center',
    marginBottom: 40, // Space between the text and the button
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 10,
    color: '#FFFFFF', // White for visibility on dark background
    // Removed marginTop: 'auto' as it's handled by flex-end on textContainer
  },
  subtitle: {
    fontSize: 18,
    textAlign: 'center',
    lineHeight: 26,
    color: '#E0E0E0', // Light grey for the quote text
    paddingHorizontal: 20,
    // Removed marginBottom: 'auto'
  },
  button: {
    backgroundColor: '#3498DB',
    width: '100%',
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
    marginBottom: 20, // Bottom padding for the button
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  // Loading container styles
  loadingContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#3498DB',
    fontWeight: '500',
  },
});
