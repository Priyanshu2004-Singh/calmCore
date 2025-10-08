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
    Keyboard,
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
    const [keyboardHeight, setKeyboardHeight] = useState(0);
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

    // Keyboard handling
    useEffect(() => {
        const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', (e) => {
            setKeyboardHeight(e.endCoordinates.height);
            // Scroll to bottom when keyboard opens
            setTimeout(() => {
                scrollViewRef.current?.scrollToEnd({ animated: true });
            }, 100);
        });
        
        const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', () => {
            setKeyboardHeight(0);
        });

        return () => {
            keyboardDidShowListener?.remove();
            keyboardDidHideListener?.remove();
        };
    }, []);

    const handleSendMessage = async () => {
        if (inputText.trim()) {
            const userMessage = { id: String(messages.length + 1), type: 'user', text: inputText.trim() };
            
            setMessages((prevMessages) => [...prevMessages, userMessage]);
            setInputText('');
            setIsAILoading(true);

            // Scroll to bottom after sending message
            setTimeout(() => {
                scrollViewRef.current?.scrollToEnd({ animated: true });
            }, 100);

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
                    chatHistory: chatHistoryForAPI,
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
                setIsAILoading(false);
            }

            // Scroll to bottom after AI response
            setTimeout(() => {
                scrollViewRef.current?.scrollToEnd({ animated: true });
            }, 100);
        }
    };

    return (
        <View style={styles.safeArea}>
            <LinearGradient colors={['#121212', '#1E1E1E', '#121212']} style={styles.gradientBackground}>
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
                    contentContainerStyle={[
                        styles.chatContainer,
                        { paddingBottom: keyboardHeight > 0 ? 10 : 120 }
                    ]}
                    onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
                    keyboardShouldPersistTaps="handled"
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
                    keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 20}
                >
                    <View style={[
                        styles.inputContainer,
                        { marginBottom: keyboardHeight > 0 ? (Platform.OS === 'ios' ? 0 : keyboardHeight - 20) : 0 }
                    ]}>
                        <TextInput
                            style={styles.textInput}
                            placeholder="Type your message..."
                            placeholderTextColor="#777"
                            multiline
                            value={inputText}
                            onChangeText={setInputText}
                            maxLength={500}
                            textAlignVertical="center"
                            onFocus={() => {
                                setTimeout(() => {
                                    scrollViewRef.current?.scrollToEnd({ animated: true });
                                }, 300);
                            }}
                        />
                        <TouchableOpacity 
                            style={styles.sendButton} 
                            onPress={handleSendMessage}
                            disabled={!inputText.trim() || isAILoading}
                        >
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
        padding: 24,
        paddingTop: Platform.OS === 'ios' ? 60 : 24,
        backgroundColor: '#1E1E1E',
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 255, 255, 0.1)',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    logo: {
        width: 90,
        height: 40,
        borderRadius: 15,
        marginRight: 16,
        objectFit: "cover",
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.25,
                shadowRadius: 4,
            },
            android: {
                elevation: 4,
            },
        }),
    },
    headerTextContainer: {
        justifyContent: 'center',
        flex: 1,
    },
    headerTitle: {
        color: '#F0F0F0',
        fontSize: 24,
        fontWeight: '800',
        marginBottom: 4,
        letterSpacing: 0.5,
    },
    headerSubtitle: {
        color: '#A0A0A0',
        fontSize: 14,
        fontWeight: '500',
        letterSpacing: 0.2,
    },
    chatContainer: {
        paddingVertical: 15,
        paddingHorizontal: 10,
        flexGrow: 1,
    },
    userMessageContainer: {
        flexDirection: 'row',
        alignSelf: 'flex-end',
        marginBottom: 10,
        alignItems: 'flex-end',
    },
    userMessageBubble: {
        backgroundColor: '#62819F',
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderRadius: 22,
        borderBottomRightRadius: 6,
        maxWidth: '80%',
        marginLeft: 10,
        ...Platform.select({
            ios: {
                shadowColor: '#62819F',
                shadowOffset: {
                    width: 0,
                    height: 3,
                },
                shadowOpacity: 0.3,
                shadowRadius: 4.65,
            },
            android: {
                elevation: 6,
            },
        }),
    },
    userAvatarPlaceholder: {
        width: 34,
        height: 34,
        borderRadius: 17,
        backgroundColor: '#A0B3D3',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.2,
        shadowRadius: 1.41,
        elevation: 2,
    },
    userAvatarText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '600',
    },
    userAvatar: {
        width: 34,
        height: 34,
        borderRadius: 17,
        borderWidth: 2,
        borderColor: '#FFFFFF',
    },
    aiMessageContainer: {
        flexDirection: 'row',
        alignSelf: 'flex-start',
        marginBottom: 10,
        alignItems: 'flex-end',
    },
    aiMessageBubble: {
        backgroundColor: '#2C2C2C',
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderRadius: 22,
        borderBottomLeftRadius: 6,
        maxWidth: '80%',
        marginRight: 10,
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: {
                    width: 0,
                    height: 3,
                },
                shadowOpacity: 0.2,
                shadowRadius: 4.65,
            },
            android: {
                elevation: 4,
            },
        }),
    },
    aiAvatar: {
        width: 34,
        height: 34,
        borderRadius: 17,
        borderWidth: 2,
        borderColor: '#FFFFFF',
    },
    messageText: {
        color: '#F0F0F0',
        fontSize: 16,
        lineHeight: 24,
        letterSpacing: 0.3,
        fontWeight: '400',
    },
    // Loading dots styles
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
        backgroundColor: '#16213e',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        padding: 16,
        paddingHorizontal: 20,
        backgroundColor: '#1E1E1E',
        borderTopWidth: 1,
        borderTopColor: 'rgba(255, 255, 255, 0.1)',
        paddingBottom: Platform.OS === 'ios' ? 34 : 20,
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: {
                    width: 0,
                    height: -4,
                },
                shadowOpacity: 0.15,
                shadowRadius: 6,
            },
            android: {
                elevation: 8,
            },
        }),
    },
    textInput: {
        flex: 1,
        paddingHorizontal: 20,
        paddingVertical: 14,
        borderRadius: 25,
        backgroundColor: '#2C2C2C',
        color: '#FFFFFF',
        fontSize: 16,
        marginRight: 12,
        maxHeight: 100,
        minHeight: 50,
        textAlignVertical: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.12)',
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: {
                    width: 0,
                    height: 2,
                },
                shadowOpacity: 0.15,
                shadowRadius: 3,
            },
            android: {
                elevation: 3,
            },
        }),
    },
    sendButton: {
        backgroundColor: '#62819F',
        borderRadius: 25,
        width: 50,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        ...Platform.select({
            ios: {
                shadowColor: '#62819F',
                shadowOffset: {
                    width: 0,
                    height: 3,
                },
                shadowOpacity: 0.3,
                shadowRadius: 4.65,
            },
            android: {
                elevation: 6,
            },
        }),
    },
});
