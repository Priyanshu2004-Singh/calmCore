import { StyleSheet, Text, View, ImageBackground, TouchableOpacity, ActivityIndicator } from 'react-native';
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Welcome = ({ navigation }) => {
  const [quote, setQuote] = useState('...');
  const [loading, setLoading] = useState(true);

  const fetchQuote = async () => {
    try {
      const response = await axios.post("http://10.0.2.2:8000/api/randomQuote");
      setQuote(response.data.quote);
    } catch (error) {
      console.error("Error fetching quote:", error);
      setQuote("Failed to load quote. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []); // The empty array ensures this runs only once when the component mounts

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
});