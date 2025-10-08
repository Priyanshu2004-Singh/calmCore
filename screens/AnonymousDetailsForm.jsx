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
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// --- Color Palette ---
const Colors = {
  background: '#121212',
  cardBackground: '#1f1f1f',
  textPrimary: '#E0E0E0',
  textSecondary: '#B0B0B0',
  accent: '#A45DFF', // A vibrant purple for buttons and accents
  inputBorder: '#424242',
  success: '#4CAF50',
  error: '#F44336',
  warning: '#FF9800',
};

// --- AnonymousDetailsForm Component (now a full screen) ---
const AnonymousDetailsForm = ({navigation}) => {
  const [anonymousName, setAnonymousName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const genderOptions = [
    { id: 'male', label: 'Male', icon: 'gender-male' },
    { id: 'female', label: 'Female', icon: 'gender-female' },
    { id: 'other', label: 'Other', icon: 'gender-non-binary' },
    { id: 'prefer_not_to_say', label: 'Prefer not to say', icon: 'help-circle-outline' }
  ];

  // Validation functions
  const validateForm = () => {
    const newErrors = {};

    // Validate anonymous name
    if (!anonymousName.trim()) {
      newErrors.anonymousName = 'Anonymous name is required';
    } else if (anonymousName.trim().length < 2) {
      newErrors.anonymousName = 'Name must be at least 2 characters';
    } else if (anonymousName.trim().length > 50) {
      newErrors.anonymousName = 'Name must be less than 50 characters';
    } else if (!/^[a-zA-Z0-9_\s-]+$/.test(anonymousName.trim())) {
      newErrors.anonymousName = 'Name can only contain letters, numbers, spaces, hyphens, and underscores';
    }

    // Validate age
    if (!age.trim()) {
      newErrors.age = 'Age is required';
    } else {
      const parsedAge = parseInt(age.trim(), 10);
      if (isNaN(parsedAge)) {
        newErrors.age = 'Please enter a valid number';
      } else if (parsedAge < 13) {
        newErrors.age = 'Age must be 13 or older';
      } else if (parsedAge > 120) {
        newErrors.age = 'Please enter a valid age';
      }
    }

    // Validate gender
    if (!gender) {
      newErrors.gender = 'Please select your gender';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    // Clear previous errors
    setErrors({});

    // Validate form
    if (!validateForm()) {
      Alert.alert(
        'Validation Error',
        'Please correct the errors and try again.',
        [{ text: 'OK' }]
      );
      return;
    }

    setIsLoading(true);

    try {
      const details = {
        anonymousName: anonymousName.trim(),
        age: parseInt(age.trim(), 10),
        gender: gender,
        timestamp: new Date().toISOString(),
      };

      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Here you would typically send the `details` object to a backend API
      console.log('Submitted details:', details);

      // Show success message
      Alert.alert(
        'Details Submitted Successfully',
        'Your anonymous details have been securely shared with the healthcare provider.',
        [
          { 
            text: 'Continue', 
            onPress: () => {
              // Reset form and navigate
              setAnonymousName('');
              setAge('');
              setGender('');
              navigation.navigate("ConsultPage", { userDetails: details });
            }
          }
        ]
      );

    } catch (error) {
      console.error('Submission error:', error);
      Alert.alert(
        'Submission Failed',
        'There was an error submitting your details. Please check your connection and try again.',
        [
          { text: 'Retry', onPress: handleSubmit },
          { text: 'Cancel', style: 'cancel' }
        ]
      );
    } finally {
      setIsLoading(false);
    }
  };

  const clearError = (field) => {
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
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
                style={[
                  styles.input,
                  errors.anonymousName && styles.inputError
                ]}
                placeholder="e.g., Patient_123, User_456"
                placeholderTextColor={Colors.textSecondary}
                value={anonymousName}
                onChangeText={(text) => {
                  setAnonymousName(text);
                  clearError('anonymousName');
                }}
                autoCapitalize="none"
                maxLength={50}
                editable={!isLoading}
              />
              {errors.anonymousName && (
                <View style={styles.errorContainer}>
                  <Icon name="alert-circle" size={14} color={Colors.error} />
                  <Text style={styles.errorText}>{errors.anonymousName}</Text>
                </View>
              )}
              <Text style={styles.helpText}>
                Choose any name to protect your identity
              </Text>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Your Age</Text>
              <TextInput
                style={[
                  styles.input,
                  errors.age && styles.inputError
                ]}
                placeholder="e.g., 25"
                placeholderTextColor={Colors.textSecondary}
                value={age}
                onChangeText={(text) => {
                  // Only allow numbers
                  const numericText = text.replace(/[^0-9]/g, '');
                  setAge(numericText);
                  clearError('age');
                }}
                keyboardType="numeric"
                maxLength={3}
                editable={!isLoading}
              />
              {errors.age && (
                <View style={styles.errorContainer}>
                  <Icon name="alert-circle" size={14} color={Colors.error} />
                  <Text style={styles.errorText}>{errors.age}</Text>
                </View>
              )}
              <Text style={styles.helpText}>
                Helps provide age-appropriate consultation
              </Text>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Gender</Text>
              <View style={styles.genderContainer}>
                {genderOptions.map((option) => (
                  <TouchableOpacity
                    key={option.id}
                    style={[
                      styles.genderOption,
                      gender === option.id && styles.genderOptionSelected,
                      errors.gender && !gender && styles.genderOptionError
                    ]}
                    onPress={() => {
                      setGender(option.id);
                      clearError('gender');
                    }}
                    disabled={isLoading}
                  >
                    <Icon 
                      name={option.icon} 
                      size={20} 
                      color={
                        gender === option.id 
                          ? Colors.accent 
                          : Colors.textSecondary
                      } 
                    />
                    <Text style={[
                      styles.genderOptionText,
                      gender === option.id && styles.genderOptionTextSelected
                    ]}>
                      {option.label}
                    </Text>
                    {gender === option.id && (
                      <Icon name="check-circle" size={16} color={Colors.accent} />
                    )}
                  </TouchableOpacity>
                ))}
              </View>
              {errors.gender && (
                <View style={styles.errorContainer}>
                  <Icon name="alert-circle" size={14} color={Colors.error} />
                  <Text style={styles.errorText}>{errors.gender}</Text>
                </View>
              )}
              <Text style={styles.helpText}>
                Optional but helps provide personalized care
              </Text>
            </View>

            <TouchableOpacity 
              style={[
                styles.button,
                isLoading && styles.buttonDisabled
              ]} 
              onPress={handleSubmit}
              disabled={isLoading}
            >
              {isLoading ? (
                <View style={styles.buttonLoadingContent}>
                  <ActivityIndicator size="small" color={Colors.textPrimary} />
                  <Text style={[styles.buttonText, { marginLeft: 10 }]}>
                    Submitting...
                  </Text>
                </View>
              ) : (
                <>
                  <Icon name="shield-check" size={20} color={Colors.textPrimary} />
                  <Text style={[styles.buttonText, { marginLeft: 8 }]}>
                    Submit Anonymously
                  </Text>
                </>
              )}
            </TouchableOpacity>

            <View style={styles.privacyNote}>
              <Icon name="lock" size={16} color={Colors.success} />
              <Text style={styles.privacyText}>
                Your information is encrypted and kept completely anonymous
              </Text>
            </View>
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
  inputError: {
    borderColor: Colors.error,
    borderWidth: 2,
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  errorText: {
    color: Colors.error,
    fontSize: 12,
    marginLeft: 5,
    flex: 1,
  },
  helpText: {
    color: Colors.textSecondary,
    fontSize: 11,
    marginTop: 5,
    fontStyle: 'italic',
  },
  genderContainer: {
    marginTop: 8,
  },
  genderOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.inputBorder,
    backgroundColor: '#2b2b2b',
    marginBottom: 8,
  },
  genderOptionSelected: {
    borderColor: Colors.accent,
    backgroundColor: 'rgba(164, 93, 255, 0.1)',
  },
  genderOptionError: {
    borderColor: Colors.error,
  },
  genderOptionText: {
    color: Colors.textSecondary,
    fontSize: 16,
    marginLeft: 12,
    flex: 1,
  },
  genderOptionTextSelected: {
    color: Colors.accent,
    fontWeight: '600',
  },
  button: {
    backgroundColor: Colors.accent,
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 5,
    flexDirection: 'row',
  },
  buttonDisabled: {
    backgroundColor: '#666666',
    shadowOpacity: 0.2,
  },
  buttonLoadingContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  buttonText: {
    color: Colors.textPrimary,
    fontSize: 18,
    fontWeight: 'bold',
  },
  privacyNote: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
    padding: 12,
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(76, 175, 80, 0.3)',
  },
  privacyText: {
    color: Colors.success,
    fontSize: 12,
    marginLeft: 8,
    flex: 1,
    lineHeight: 16,
  },
});

export default AnonymousDetailsForm;