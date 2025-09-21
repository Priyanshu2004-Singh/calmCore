import React, { useState, useRef, useEffect } from 'react';
import {
    StyleSheet,
    Text,
    View,
    ScrollView,
    TextInput,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    Image,
    Animated,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import axios from 'axios';

// User message bubble with user logo
const UserMessage = ({ text, userAvatar }) => (
    <View style={styles.userMessageContainer}>
        {userAvatar ? (
            <Image source={userAvatar} style={styles.userAvatar} />
        ) : (
            <View style={styles.userAvatarPlaceholder}>
                <Text style={styles.userAvatarText}>U</Text>
            </View>
        )}
        <View style={styles.userMessageBubble}>
            <Text style={styles.messageText}>{text}</Text>
        </View>
    </View>
);

// AI message bubble with AI image
const AIMessage = ({ text, aiAvatar }) => (
    <View style={styles.aiMessageContainer}>
        {aiAvatar && <Image source={aiAvatar} style={styles.aiAvatar} />}
        <View style={styles.aiMessageBubble}>
            <Text style={styles.messageText}>{text}</Text>
        </View>
    </View>
);

// New component for the animated loading dots
const AILoadingDots = ({ aiAvatar }) => {
    const dot1Anim = useRef(new Animated.Value(0)).current;
    const dot2Anim = useRef(new Animated.Value(0)).current;
    const dot3Anim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        const createAnimation = (animatedValue, delay) => Animated.loop(
            Animated.sequence([
                Animated.timing(animatedValue, { toValue: 1, duration: 300, delay, useNativeDriver: true }),
                Animated.timing(animatedValue, { toValue: 0, duration: 300, useNativeDriver: true }),
            ])
        );

        const anim1 = createAnimation(dot1Anim, 0);
        const anim2 = createAnimation(dot2Anim, 150);
        const anim3 = createAnimation(dot3Anim, 300);

        Animated.parallel([anim1, anim2, anim3]).start();
    }, [dot1Anim, dot2Anim, dot3Anim]);

    return (
        <View style={styles.aiMessageContainer}>
            {aiAvatar && <Image source={aiAvatar} style={styles.aiAvatar} />}
            <View style={styles.aiMessageBubble}>
                <View style={styles.loadingDotsContainer}>
                    <Animated.View style={[styles.loadingDot, { opacity: dot1Anim }]} />
                    <Animated.View style={[styles.loadingDot, { opacity: dot2Anim }]} />
                    <Animated.View style={[styles.loadingDot, { opacity: dot3Anim }]} />
                </View>
            </View>
        </View>
    );
};

const AIChatScreen = () => {
    const [messages, setMessages] = useState([]);
    const [inputText, setInputText] = useState('');
    const [isAILoading, setIsAILoading] = useState(false);
    const scrollViewRef = useRef();
    const isMounted = useRef(false);

    // Replace with your actual AI avatar image
    const aiAvatar = require('../assets/images/aichat.jpg');
    const userAvatar = require('../assets/images/anonymous.jpg');

    // Add your new logo here
    const myLogo = require('../assets/images/logo.png');

    useEffect(() => {
        // Only send the welcome message once when the component mounts
        if (!isMounted.current) {
            setMessages([{ id: '1', type: 'ai', text: 'Hello! I am your anonymous AI assistant. How can I help you today?' }]);
            isMounted.current = true;
        }
    }, []);

    const handleSendMessage = async () => {
        if (inputText.trim()) {
            const userMessage = { id: String(messages.length + 1), type: 'user', text: inputText.trim() };
            
            setMessages((prevMessages) => [...prevMessages, userMessage]);
            setInputText('');
            setIsAILoading(true); // <-- Set loading state to true

            try {
                const backendUrl = 'http://10.0.2.2:8000/api/chat';

                // Get only the last 5 messages from the state
                const recentMessages = messages.slice(-5);

                const chatHistoryForAPI = recentMessages.map(msg => ({
                    role: msg.type === 'user' ? 'user' : 'assistant',
                    content: msg.text,
                }));

                const response = await axios.post(backendUrl, {
                    prompt: userMessage.text,
                    chatHistory: chatHistoryForAPI, // <-- NOW SENDING ONLY RECENT CHAT HISTORY
                });

                const aiResponseText = response.data.aiResponse;
                
                setMessages((prevMessages) => [
                    ...prevMessages,
                    { id: String(prevMessages.length + 1), type: 'ai', text: aiResponseText },
                ]);

            } catch (error) {
                console.error("Error fetching AI response from backend:", error);
                setMessages((prevMessages) => [
                    ...prevMessages,
                    { id: String(prevMessages.length + 1), type: 'ai', text: "Error: I'm unable to connect. Please try again." },
                ]);
            } finally {
                setIsAILoading(false); // <-- Set loading state to false
            }

            scrollViewRef.current.scrollToEnd({ animated: true });
        }
    };

    return (
        <View style={styles.safeArea}>
            <LinearGradient colors={['#1a1a2e', '#16213e']} style={styles.gradientBackground}>
                {/* Header Section */}
                <View style={styles.header}>
                    <Image source={myLogo} style={styles.logo} />
                    <View style={styles.headerTextContainer}>
                        <Text style={styles.headerTitle}>Anonymous Chat</Text>
                        <Text style={styles.headerSubtitle}>Ask without fear of exposure</Text>
                    </View>
                </View>

                <ScrollView
                    ref={scrollViewRef}
                    contentContainerStyle={styles.chatContainer}
                    onContentSizeChange={() => scrollViewRef.current.scrollToEnd({ animated: true })}
                >
                    {messages.map((msg) =>
                        msg.type === 'user' ? (
                            <UserMessage key={msg.id} text={msg.text} userAvatar={userAvatar} />
                        ) : (
                            <AIMessage key={msg.id} text={msg.text} aiAvatar={aiAvatar} />
                        )
                    )}
                    {/* Conditionally render the loading dots */}
                    {isAILoading && <AILoadingDots aiAvatar={aiAvatar} />}
                </ScrollView>

                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.keyboardAvoidingView}
                    keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
                >
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.textInput}
                            placeholder="Type your message..."
                            placeholderTextColor="#777"
                            multiline
                            value={inputText}
                            onChangeText={setInputText}
                        />
                        <TouchableOpacity style={styles.sendButton} onPress={handleSendMessage}>
                            <Icon name="send" size={24} color="#FFF" />
                        </TouchableOpacity>
                    </View>
                </KeyboardAvoidingView>
            </LinearGradient>
        </View>
    );
};

export default AIChatScreen;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },
    gradientBackground: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        backgroundColor: '#16213e',
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#33334d',
    },
    logo: {
        marginTop: 20,
        width: 120,
        height: 50,
        borderRadius: 20,
        marginRight: 10,
        objectFit: "cover",
    },
    headerTextContainer: {
        justifyContent: 'center',
    },
    headerTitle: {
        color: '#EFEFEF',
        fontSize: 20,
        fontWeight: 'bold',
    },
    headerSubtitle: {
        color: '#a9a9a9',
        fontSize: 14,
    },
    chatContainer: {
        paddingVertical: 15,
        paddingHorizontal: 10,
    },
    userMessageContainer: {
        flexDirection: 'row',
        alignSelf: 'flex-end',
        marginBottom: 10,
        alignItems: 'flex-end',
    },
    userMessageBubble: {
        backgroundColor: '#007AFF',
        paddingVertical: 12,
        paddingHorizontal: 18,
        borderRadius: 20,
        borderBottomRightRadius: 5,
        maxWidth: '80%',
        marginLeft: 8,
    },
    userAvatarPlaceholder: {
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: '#A0B3D3',
        justifyContent: 'center',
        alignItems: 'center',
    },
    userAvatarText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: 'bold',
    },
    userAvatar: {
        width: 30,
        height: 30,
        borderRadius: 15,
    },
    aiMessageContainer: {
        flexDirection: 'row',
        alignSelf: 'flex-start',
        marginBottom: 10,
        alignItems: 'flex-end',
    },
    aiMessageBubble: {
        backgroundColor: '#33334d',
        paddingVertical: 12,
        paddingHorizontal: 18,
        borderRadius: 20,
        borderBottomLeftRadius: 5,
        maxWidth: '80%',
        marginRight: 8,
    },
    aiAvatar: {
        width: 30,
        height: 30,
        borderRadius: 15,
    },
    messageText: {
        color: '#FFF',
        fontSize: 16,
        lineHeight: 22,
    },
    // New styles for the loading dots
    loadingDotsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        width: 40,
        height: 15,
    },
    loadingDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#a9a9a9',
        marginHorizontal: 2,
    },
    keyboardAvoidingView: {
        width: '100%',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 10,
        backgroundColor: '#16213e',
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: '#33334d',
    },
    textInput: {
        flex: 1,
        paddingHorizontal: 15,
        paddingVertical: 12,
        borderRadius: 25,
        backgroundColor: '#2b2b4d',
        color: '#FFF',
        fontSize: 16,
        marginRight: 10,
        maxHeight: 120,
    },
    sendButton: {
        backgroundColor: '#007AFF',
        borderRadius: 25,
        width: 45,
        height: 45,
        justifyContent: 'center',
        alignItems: 'center',
    },
});