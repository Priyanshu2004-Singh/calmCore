import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from 'react-native';

const CommunityChat = ({ username }) => {
  const [messages, setMessages] = useState([
    { sender: 'System', text: 'Welcome to CalmCore Community!' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (input.trim()) {
      setMessages([...messages, { sender: username, text: input }]);
      setInput('');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Community Chat</Text>
      <FlatList
        data={messages}
        keyExtractor={(_, idx) => String(idx)}
        renderItem={({ item }) => (
          <View style={styles.message}>
            <Text style={styles.sender}>{item.sender}: </Text>
            <Text>{item.text}</Text>
          </View>
        )}
        style={styles.chatList}
      />
      <View style={styles.inputRow}>
        <TextInput
          value={input}
          onChangeText={setInput}
          placeholder="Send a message…"
          style={styles.input}
        />
        <TouchableOpacity style={styles.button} onPress={handleSend}>
          <Text style={styles.buttonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  header: { fontSize: 18, marginBottom: 12 },
  chatList: { flex: 1, marginBottom: 12, backgroundColor: '#f5f5f5', borderRadius: 8 },
  message: { flexDirection: 'row', marginBottom: 8 },
  sender: { fontWeight: 'bold' },
  inputRow: { flexDirection: 'row', alignItems: 'center' },
  input: { flex: 1, borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 8, marginRight: 8 },
  button: { backgroundColor: '#448aff', padding: 10, borderRadius: 8 },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});

export default CommunityChat;
