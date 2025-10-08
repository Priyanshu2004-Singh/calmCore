import React, { useState, useRef, useEffect } from 'rea  const handleSend = async () => {
    if (input.trim()) {
      setSending(true);
      const newMessage = {
        id: Date.now().toString(),
        sender: username || 'Anonymous',
        text: input.trim(),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isSystem: false,
        isSending: true
      };
      
      setMessages(prevMessages => [...prevMessages, newMessage]);
      setInput('');
      
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setMessages(prevMessages => 
        prevMessages.map(msg => 
          msg.id === newMessage.id ? { ...msg, isSending: false } : msg
        )
      );
      setSending(false);
      scrollToBottom();
    }
  }; 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  FlatList, 
  Platform,
  Animated,
  Keyboard,
  Dimensions,
  ActivityIndicator
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { darkStyles, colors } from '../themes/darkStyles.js';

const CommunityChat = ({ username }) => {
  const [messages, setMessages] = useState([
    {
      id: '1',
      sender: 'System',
      text: 'Welcome to CalmCore Community! This is a safe space for sharing and supporting each other.',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isSystem: true,
    }
  ]);
  const [input, setInput] = useState('');
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);
  const [sending, setSending] = useState(false);
  const flatListRef = useRef(null);
  const inputHeight = useRef(new Animated.Value(40)).current;
  const fadeAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const keyboardWillShow = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow',
      () => setKeyboardVisible(true)
    );
    const keyboardWillHide = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide',
      () => setKeyboardVisible(false)
    );

    return () => {
      keyboardWillShow.remove();
      keyboardWillHide.remove();
    };
  }, []);

  const scrollToBottom = () => {
    if (flatListRef.current && messages.length > 0) {
      flatListRef.current.scrollToEnd({ animated: true });
    }
  };

  const handleSend = async () => {
    if (input.trim()) {
      const newMessage = {
        id: Date.now().toString(),
        sender: username || 'Anonymous',
        text: input.trim(),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isSystem: false,
      };
      setMessages(prevMessages => [...prevMessages, newMessage]);
      setInput('');
    }
  };

  const renderMessage = ({ item, index }) => {
    const isLastMessage = index === messages.length - 1;
    const messageOpacity = item.isSending ? 0.7 : 1;
    
    return (
      <Animated.View
        style={[
          darkStyles.messageContainer,
          item.isSystem ? darkStyles.systemMessage : darkStyles.userMessage,
          {
            opacity: messageOpacity,
            transform: [{ scale: item.isSending ? 0.98 : 1 }],
            marginBottom: isLastMessage ? 12 : 8,
            ...Platform.select({
              ios: {
                shadowColor: colors.primary,
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
              },
              android: {
                elevation: 2,
              },
            }),
          }
        ]}
      >
        {!item.isSystem && (
          <View style={darkStyles.messageSenderContainer}>
            <Text style={[
              darkStyles.messageSender, 
              { 
                fontWeight: '600', 
                fontSize: 13,
                marginBottom: 4,
                color: colors.accent 
              }
            ]}>
              {item.sender}
            </Text>
          </View>
        )}
        <Text style={[
          item.isSystem ? darkStyles.systemMessageText : darkStyles.messageText,
          { 
            fontSize: item.isSystem ? 14 : 15,
            lineHeight: item.isSystem ? 20 : 22,
          }
        ]}>
          {item.text}
        </Text>
        <View style={darkStyles.messageFooter}>
          <Text style={[
            darkStyles.messageTime,
            { fontSize: 11, color: colors.textSecondary }
          ]}>
            {item.time}
          </Text>
          {item.isSending && (
            <ActivityIndicator 
              size="small" 
              color={colors.accent} 
              style={{ marginLeft: 8 }}
            />
          )}
        </View>
      </Animated.View>
    );
  };

  return (
    <View style={[darkStyles.contentContainer, { flex: 1 }]}>
      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id}
        style={[darkStyles.messagesList, { flex: 1 }]}
        contentContainerStyle={[
          darkStyles.messagesContent,
          {
            paddingHorizontal: 16,
            paddingTop: 16,
            paddingBottom: isKeyboardVisible ? 80 : 16
          }
        ]}
        showsVerticalScrollIndicator={false}
        inverted={false}
        onContentSizeChange={scrollToBottom}
        onLayout={scrollToBottom}
      />
      <Animated.View 
        style={[
          darkStyles.chatInputContainer,
          {
            paddingHorizontal: 16,
            paddingVertical: 12,
            borderTopWidth: 1,
            borderTopColor: colors.border,
            backgroundColor: colors.background,
            ...Platform.select({
              ios: {
                shadowColor: colors.shadow,
                shadowOffset: { width: 0, height: -3 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
              },
              android: {
                elevation: 4,
              },
            }),
          }
        ]}
      >
        <View style={{ flex: 1, marginRight: 12 }}>
          <TextInput
            style={[
              darkStyles.chatInput,
              {
                minHeight: 40,
                maxHeight: 100,
                backgroundColor: colors.inputBackground,
                borderRadius: 20,
                paddingHorizontal: 16,
                paddingVertical: 10,
                fontSize: 15,
                color: colors.text,
                borderWidth: 1,
                borderColor: colors.border,
              }
            ]}
            placeholder="Share your thoughts with the community..."
            placeholderTextColor={colors.placeholder}
            value={input}
            onChangeText={setInput}
            multiline
            maxLength={500}
            returnKeyType="send"
            onSubmitEditing={handleSend}
            blurOnSubmit={Platform.OS === 'ios'}
            {...(Platform.OS === 'ios' && { scrollEnabled: true })}
          />
          {input.length > 300 && (
            <Animated.Text 
              style={[
                darkStyles.characterCount,
                {
                  position: 'absolute',
                  bottom: 8,
                  right: 12,
                  fontSize: 11,
                  color: input.length > 450 ? colors.error : colors.textSecondary,
                  opacity: fadeAnim
                }
              ]}
            >
              {input.length}/500
            </Animated.Text>
          )}
        </View>
        <TouchableOpacity 
          onPress={handleSend} 
          style={[
            darkStyles.sendButton,
            {
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: input.trim() ? colors.primary : colors.disabled,
              alignItems: 'center',
              justifyContent: 'center',
              ...Platform.select({
                ios: {
                  shadowColor: colors.primary,
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.3,
                  shadowRadius: 4,
                },
                android: {
                  elevation: 3,
                },
              }),
            }
          ]}
          disabled={!input.trim() || sending}
          activeOpacity={0.7}
          accessibilityLabel="Send message"
          accessibilityHint="Double tap to send your message to the community"
        >
          {sending ? (
            <ActivityIndicator size="small" color={colors.buttonText} />
          ) : (
            <Icon 
              name="send" 
              size={20} 
              color={colors.buttonText} 
              style={{ marginLeft: 2 }} 
            />
          )}
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

export default CommunityChat;
