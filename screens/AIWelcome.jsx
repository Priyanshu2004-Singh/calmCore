import { StyleSheet, Text, View } from 'react-native';
import React, { useEffect } from 'react';
import { LinearGradient } from 'react-native-linear-gradient';

// This component must be part of a React Navigation Stack Navigator to receive the 'navigation' prop.
const AIWelcome = ({ navigation }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate('AIChatScreen');
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <LinearGradient
      colors={['#1a1a2e', '#16213e']}
      style={styles.container}
    >
      <Text style={styles.title}>DocBot AI</Text>
      <Text style={styles.subtitle}>Your AI-powered healthcare assistant</Text>
    </LinearGradient>
  );
};

export default AIWelcome;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 38,
    fontWeight: 'bold',
    color: '#e94560',
    marginBottom: 15,
    textShadowColor: 'rgba(233, 69, 96, 0.5)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 8,
  },
  subtitle: {
    fontSize: 18,
    color: '#a9a9a9',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});