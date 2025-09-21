// CommunityChat.js
import React, { useState, useEffect } from 'react';
import { View, TextInput, Button, FlatList, Text, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Fake AI moderation simulation function
const moderateMessage = async (message) => {
  const keywords = ['suicide', 'self-harm', 'kill myself', 'die'];
  const lower = message.toLowerCase();
  return keywords.some((kw) => lower.includes(kw));
};

const CommunityChat = ({ username }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  // Add message with AI moderation
  const sendMessage = async () => {
    if (!input.trim()) return;

    const flagged = await moderateMessage(input);
    if (flagged) {
      Alert.alert(
        'Message flagged',
        'Your message contains sensitive content. If you need help, please contact support.',
      );
      // Optionally handle flag - suspend user, notify mod, etc.
      return;
    }

    setMessages((msgs) => [...msgs, { id: Date.now().toString(), username, text: input }]);
    setInput('');
  };

  return (
    <SafeAreaView style={{ flex: 1, padding: 12 }}>
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text style={{ marginVertical: 4 }}>
            <Text style={{ fontWeight: 'bold' }}>{item.username}: </Text>
            {item.text}
          </Text>
        )}
      />
      <View style={{ flexDirection: 'row', marginTop: 8 }}>
        <TextInput
          style={{
            flex: 1,
            borderWidth: 1,
            borderRadius: 8,
            paddingHorizontal: 12,
            fontSize: 16,
          }}
          placeholder="Type a message"
          value={input}
          onChangeText={setInput}
        />
        <Button title="Send" onPress={sendMessage} />
      </View>
    </SafeAreaView>
  );
};

export default CommunityChat;
