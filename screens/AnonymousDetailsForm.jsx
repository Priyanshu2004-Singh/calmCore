import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// --- Color Palette ---
const Colors = {
  background: '#121212',
  cardBackground: '#1f1f1f',
  textPrimary: '#E0E0E0',
  textSecondary: '#B0B0B0',
  accent: '#A45DFF', // A vibrant purple for buttons and accents
  inputBorder: '#424242',
};

// --- AnonymousDetailsForm Component (now a full screen) ---
const AnonymousDetailsForm = ({navigation}) => {
  const [anonymousName, setAnonymousName] = useState('');
  const [age, setAge] = useState('');

  const handleSubmit = () => {
    if (!anonymousName.trim() || !age.trim()) {
      Alert.alert('Missing Information', 'Please provide an anonymous name and your age.', [{ text: 'OK' }]);
      return;
    }

    const parsedAge = parseInt(age, 10);
    if (isNaN(parsedAge) || parsedAge <= 0) {
      Alert.alert('Invalid Age', 'Please enter a valid age.', [{ text: 'OK' }]);
      return;
    }

    const details = {
      anonymousName: anonymousName.trim(),
      age: parsedAge,
    };

    // --- Action upon submission ---
    // Here you would typically send the `details` object to a backend API or navigate
    // to the next screen, passing this data.
    console.log('Submitted details:', details);
    navigation.navigate("ConsultPage")

    Alert.alert(
      'Details Submitted',
      'Your anonymous details have been shared with the doctor.',
      [{ text: 'OK' }]
    );

    // Reset the form fields after submission
    setAnonymousName('');
    setAge('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoidingView}
      >
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={styles.formCard}>
            <Text style={styles.formHeading}>
              Share Basic Details Anonymously
            </Text>

            <Text style={styles.subHeading}>
              Please provide a simple, anonymous name and your age.
              This information will be shared with the doctor to
              provide a more accurate consultation.
            </Text>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Anonymous Name</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., Patient_123"
                placeholderTextColor={Colors.textSecondary}
                value={anonymousName}
                onChangeText={setAnonymousName}
                autoCapitalize="none"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Your Age</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., 30"
                placeholderTextColor={Colors.textSecondary}
                value={age}
                onChangeText={setAge}
                keyboardType="numeric"
              />
            </View>

            <TouchableOpacity style={styles.button} onPress={handleSubmit}>
              <Text style={styles.buttonText}>Submit Anonymously</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  formCard: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: Colors.cardBackground,
    borderRadius: 16,
    padding: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
  },
  formHeading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 10,
    textAlign: 'center',
  },
  subHeading: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 25,
    textAlign: 'center',
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    fontWeight: '500',
    color: Colors.textSecondary,
  },
  input: {
    height: 50,
    borderColor: Colors.inputBorder,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 15,
    color: Colors.textPrimary,
    backgroundColor: '#2b2b2b',
    fontSize: 16,
  },
  button: {
    backgroundColor: Colors.accent,
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 5,
  },
  buttonText: {
    color: Colors.textPrimary,
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default AnonymousDetailsForm;