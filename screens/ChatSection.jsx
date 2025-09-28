import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, Platform } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { darkStyles, colors } from '../themes/darkStyles.js';

const ChatSection = ({ username }) => {
  const [messages, setMessages] = useState([
    {
      id: '1',
      sender: 'System',
      text: 'Welcome to CalmCore! This is a safe space for sharing and supporting each other.',
      time: '02:44 PM',
      isSystem: true,
    },
    {
      id: '2',
      sender: 'System',
      text: 'Remember to be kind and respectful to everyone in our community.',
      time: '02:49 PM',
      isSystem: true,
    },
  ]);
  const [input, setInput] = useState('');

  const sendMessage = () => {
    if (input.trim()) {
      const newMessage = {
        id: Date.now().toString(),
        sender: username,
        text: input.trim(),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isSystem: false,
      };
      // For real chat, new messages go at the bottom, so use [...messages, newMessage]
      setMessages([...messages, newMessage]);
      setInput('');
    }
  };

  const renderMessage = ({ item }) => (
    <View
      style={[
        darkStyles.messageContainer,
        item.isSystem ? darkStyles.systemMessage : darkStyles.userMessage,
      ]}
    >
      <Text style={item.isSystem ? darkStyles.systemMessageText : darkStyles.messageText}>
        {item.text}
      </Text>
      <Text style={darkStyles.messageTime}>{item.time}</Text>
    </View>
  );

  return (
    <View style={darkStyles.contentContainer}>
      <FlatList
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id}
        style={darkStyles.messagesList}
        contentContainerStyle={darkStyles.messagesContent}
      />
      <View style={darkStyles.chatInputContainer}>
        <TextInput
          style={darkStyles.chatInput}
          placeholder="Share your thoughts..."
          placeholderTextColor={colors.placeholder}
          value={input}
          onChangeText={setInput}
          multiline
          {...(Platform.OS === 'ios' && { scrollEnabled: true })}
        />
        <TouchableOpacity onPress={sendMessage} style={darkStyles.sendButton}>
          <Icon name="send" size={20} color={colors.buttonText} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ChatSection;