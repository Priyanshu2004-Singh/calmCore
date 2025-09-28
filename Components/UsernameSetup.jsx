import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { darkStyles, colors } from '../themes/darkStyles.js';

const UsernameSetup = ({ onComplete }) => {
  const [name, setName] = useState('');

  const handleSubmit = () => {
    if (name.trim()) {
      onComplete(name.trim());
    } else {
      Alert.alert('Please enter a username');
    }
  };

  return (
    <SafeAreaView style={darkStyles.setupContainer}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      <View style={darkStyles.setupContent}>
        <Text style={darkStyles.calmCoreTitle}>CalmCore</Text>
        <Text style={darkStyles.welcomeSubtitle}>
          Welcome to your mental wellness community
        </Text>

        <View style={darkStyles.setupCard}>
          <Text style={darkStyles.setupCardTitle}>Choose an anonymous username</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Enter a friendly name..."
            placeholderTextColor={colors.placeholder}
            style={darkStyles.setupInput}
            autoFocus
          />
          <Text style={darkStyles.setupDescription}>
            This will be your identity in the community
          </Text>
          <TouchableOpacity style={darkStyles.enterButton} onPress={handleSubmit}>
            <Text style={darkStyles.enterButtonText}>Enter Community</Text>
          </TouchableOpacity>
        </View>

        <Text style={darkStyles.bottomText}>
          A safe space for mental wellness and community support
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default UsernameSetup;