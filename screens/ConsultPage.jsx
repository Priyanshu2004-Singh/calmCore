import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Alert,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const Colors = {
  background: '#121212',
  chatBackground: '#1e1e1e',
  messageUser: '#A45DFF',
  messageDoctor: '#333333',
  textPrimary: '#F0F0F0',
  textSecondary: '#A0A0A0',
  inputBackground: '#2b2b2b',
  sendButton: '#A45DFF',
  endSessionButton: '#ff5555',
};

const initialMessages = [
  {
    id: '1',
    text: 'Hello, how can I help you anonymously?',
    sender: 'doctor',
    timestamp: '9:00 AM',
  },
  {
    id: '2',
    text: 'Hi Doctor. I need to consult about some symptoms.',
    sender: 'user',
    timestamp: '9:01 AM',
  },
  {
    id: '3',
    text: 'I am ready to listen. Please describe what you are experiencing.',
    sender: 'doctor',
    timestamp: '9:02 AM',
  },
];

const ChatMessage = ({ message }) => {
  const isUser = message.sender === 'user';
  return (
    <View style={[styles.messageContainer, isUser ? styles.userContainer : styles.doctorContainer]}>
      <View
        style={[
          styles.messageBubble,
          isUser ? styles.userBubble : styles.doctorBubble,
          { shadowOpacity: isUser ? 0.4 : 0.15 },
        ]}
      >
        <Text style={[styles.messageText, isUser ? styles.userText : styles.doctorText]}>{message.text}</Text>
        <Text style={[styles.timestamp, isUser ? styles.userTimestamp : styles.doctorTimestamp]}>
          {message.timestamp}
        </Text>
      </View>
    </View>
  );
};

const ConsultPage = ({navigation}) => {
  const [messages, setMessages] = useState(initialMessages);
  const [inputText, setInputText] = useState('');
  const flatListRef = useRef(null);

  useEffect(() => {
    if (flatListRef.current) {
      flatListRef.current.scrollToEnd({ animated: true });
    }
  }, [messages]);

  const handleSendMessage = () => {
    if (inputText.trim() === '') return;
    const newMessage = {
      id: Math.random().toString(),
      text: inputText.trim(),
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, newMessage]);
    setInputText('');
  };

  const handleEndSession = () => {
    Alert.alert(
      'End Chat Session',
      'Are you sure you want to end this chat session?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'End Session',
          style: 'destructive',
          onPress: () => {
            setMessages([]);
            setInputText('');
            navigation.navigate("FeedbackPage")
          },
        },
      ],
      { cancelable: true }
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Image
            source={{ uri: 'https://randomuser.me/api/portraits/women/44.jpg' }}
            style={styles.avatar}
          />
          <View>
            <Text style={styles.headerText}>Dr. Sarah Rodriguez</Text>
            <Text style={styles.subHeaderText}>Online</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.endSessionButton} onPress={handleEndSession}>
          <Icon name="power" size={24} color="#fff" />
          <Text style={styles.endSessionText}>End Session</Text>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 70}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <ChatMessage message={item} />}
          contentContainerStyle={styles.messageList}
          showsVerticalScrollIndicator={false}
        />

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            placeholder="Type your message..."
            placeholderTextColor={Colors.textSecondary}
            value={inputText}
            onChangeText={setInputText}
            multiline
            maxLength={500}
          />
          <TouchableOpacity style={styles.sendButton} onPress={handleSendMessage} disabled={inputText.trim() === ''}>
            <Icon name="send" size={24} color={inputText.trim() === '' ? '#555' : '#fff'} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row',
    backgroundColor: Colors.chatBackground,
    paddingVertical: 12,
    paddingHorizontal: 15,
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#2a2a2a',
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#555',
  },
  headerText: { fontSize: 18, fontWeight: 'bold', color: Colors.textPrimary },
  subHeaderText: { fontSize: 14, color: Colors.textSecondary, marginTop: 2 },
  endSessionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.endSessionButton,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    shadowColor: '#ff4444',
    shadowOpacity: 0.7,
    shadowRadius: 8,
    elevation: 6,
  },
  endSessionText: {
    color: 'white',
    fontWeight: '600',
    marginLeft: 6,
    fontSize: 14,
  },
  keyboardAvoidingView: { flex: 1 },
  messageList: { paddingHorizontal: 12, paddingTop: 10, paddingBottom: 10 },
  messageContainer: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  userContainer: {
    justifyContent: 'flex-end',
    marginLeft: 'auto',
  },
  doctorContainer: {
    justifyContent: 'flex-start',
    marginRight: 'auto',
  },
  messageBubble: {
    maxWidth: '80%',
    padding: 14,
    borderRadius: 22,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    elevation: 7,
  },
  userBubble: {
    backgroundColor: Colors.messageUser,
    borderBottomRightRadius: 5,
  },
  doctorBubble: {
    backgroundColor: Colors.messageDoctor,
    borderBottomLeftRadius: 5,
  },
  messageText: {
    fontSize: 16,
    color: Colors.textPrimary,
  },
  userText: {
    color: 'white',
  },
  doctorText: {
    color: Colors.textPrimary,
  },
  timestamp: {
    fontSize: 10,
    marginTop: 6,
    textAlign: 'right',
  },
  userTimestamp: {
    color: '#E0E0E0',
  },
  doctorTimestamp: {
    color: Colors.textSecondary,
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: Colors.chatBackground,
    borderTopWidth: 1,
    borderTopColor: Colors.inputBackground,
    alignItems: 'flex-end',
  },
  textInput: {
    flex: 1,
    backgroundColor: Colors.inputBackground,
    borderRadius: 25,
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: Platform.OS === 'ios' ? 14 : 12,
    fontSize: 16,
    color: Colors.textPrimary,
    maxHeight: 100,
  },
  sendButton: {
    marginLeft: 12,
    backgroundColor: Colors.sendButton,
    borderRadius: 25,
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 1,
  },
});

export default ConsultPage;
