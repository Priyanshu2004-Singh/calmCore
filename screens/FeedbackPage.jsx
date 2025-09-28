import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import SweetAlert from 'react-native-sweet-alert';

const FeedbackPage = ({ navigation }) => {
  const [rating, setRating] = useState('');
  const [comments, setComments] = useState('');

  const handleSubmit = () => {
    if (!rating || Number(rating) < 1 || Number(rating) > 5) {
      SweetAlert.showAlert({
        title: 'Invalid rating',
        subTitle: 'Please enter a rating between 1 and 5.',
        style: 'error',
      });
      return;
    }

    SweetAlert.showAlertWithOptions(
      {
        title: 'Feedback Submitted',
        subTitle: 'Thank you for your feedback!',
        confirmButtonTitle: 'OK',
        confirmButtonColor: '#A45DFF',
        style: 'success',
        cancellable: false,
      },
      (confirmed) => {
        if (confirmed) {
          navigation.navigate('Main');
        }
      }
    );
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <View style={styles.card}>
        <Text style={styles.title}>Doctor Feedback</Text>
        <Text style={styles.subtitle}>Please rate your consultation and leave any comments.</Text>

        <Text style={styles.label}>Rating (1 to 5)</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          maxLength={1}
          placeholder="Enter rating"
          placeholderTextColor="#666"
          value={rating}
          onChangeText={setRating}
        />

        <Text style={styles.label}>Comments</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Write your comments here..."
          placeholderTextColor="#666"
          value={comments}
          onChangeText={setComments}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Submit Feedback</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', justifyContent: 'center', paddingHorizontal: 20 },
  card: { backgroundColor: '#1e1e1e', borderRadius: 12, padding: 24, elevation: 10 },
  title: { fontSize: 24, fontWeight: '700', color: '#F0F0F0', marginBottom: 8, textAlign: 'center' },
  subtitle: { fontSize: 14, color: '#A0A0A0', marginBottom: 24, textAlign: 'center' },
  label: { fontSize: 14, color: '#F0F0F0', marginBottom: 6 },
  input: {
    backgroundColor: '#2b2b2b',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: '#F0F0F0',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#444',
    marginBottom: 20,
  },
  textArea: { height: 100 },
  button: {
    backgroundColor: '#A45DFF',
    paddingVertical: 14,
    borderRadius: 25,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 18 },
});

export default FeedbackPage;
