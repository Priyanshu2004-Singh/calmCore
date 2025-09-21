// UsernameSetup.js
import React, { useState } from 'react';
import { View, TextInput, Button, Alert } from 'react-native';

const UsernameSetup = ({ onComplete }) => {
  const [username, setUsername] = useState('');

  const handleStart = () => {
    if (username.trim().length < 3) {
      Alert.alert('Username too short');
      return;
    }
    // TODO: Check uniqueness if needed
    onComplete(username.trim());
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <TextInput
        placeholder="Choose anonymous username"
        value={username}
        onChangeText={setUsername}
        style={{ borderWidth: 1, borderRadius: 6, padding: 12, fontSize: 16 }}
      />
      <Button title="Enter Community Chat" onPress={handleStart} />
    </View>
  );
};
export default UsernameSetup;
