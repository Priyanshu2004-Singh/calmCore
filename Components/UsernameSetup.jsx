import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  Alert, 
  StatusBar, 
  Animated, 
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Dimensions
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { darkStyles, colors } from '../themes/darkStyles.js';

const UsernameSetup = ({ onComplete }) => {
  const [name, setName] = useState('');
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);
  const fadeAnim = new Animated.Value(0);
  const slideAnim = new Animated.Value(30);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      })
    ]).start();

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
  }, [fadeAnim, slideAnim]);

  const handleSubmit = () => {
    if (name.trim()) {
      Keyboard.dismiss();
      onComplete(name.trim());
    } else {
      Alert.alert('Username Required', 'Please enter a username to continue');
    }
  };

  const { height } = Dimensions.get('window');

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={[darkStyles.setupContainer, { height: '100%' }]}>
        <StatusBar barStyle="light-content" backgroundColor={colors.background} />
        <Animated.View 
          style={[
            darkStyles.setupContent,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }]
            }
          ]}
        >
          <View style={{ flex: isKeyboardVisible ? 0.5 : 1, justifyContent: 'center' }}>
            <Text style={[darkStyles.calmCoreTitle, { textAlign: 'center' }]}>
              CalmCore
            </Text>
            <Animated.Text 
              style={[
                darkStyles.welcomeSubtitle,
                {
                  opacity: fadeAnim,
                  transform: [{ translateY: slideAnim }],
                  textAlign: 'center',
                  marginTop: 10
                }
              ]}
            >
              Welcome to your mental wellness community
            </Animated.Text>
          </View>

          <Animated.View 
            style={[
              darkStyles.setupCard,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
                padding: 24,
                borderRadius: 20,
                marginVertical: 20,
                width: '90%',
                alignSelf: 'center',
                shadowColor: colors.primary,
                shadowOffset: {
                  width: 0,
                  height: 4,
                },
                shadowOpacity: 0.2,
                shadowRadius: 8,
                elevation: 5
              }
            ]}
          >
            <Text style={[darkStyles.setupCardTitle, { marginBottom: 20, textAlign: 'center' }]}>
              Choose an anonymous username
            </Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Enter a friendly name..."
              placeholderTextColor={colors.placeholder}
              style={[
                darkStyles.setupInput,
                {
                  backgroundColor: colors.cardDark,
                  borderRadius: 12,
                  paddingHorizontal: 16,
                  paddingVertical: 12,
                  fontSize: 16,
                  marginBottom: 12,
                  borderWidth: 1,
                  borderColor: colors.border
                }
              ]}
              autoFocus
              returnKeyType="done"
              onSubmitEditing={handleSubmit}
            />
            <Text style={[darkStyles.setupDescription, { textAlign: 'center', marginBottom: 24 }]}>
              This will be your identity in the community
            </Text>
            <TouchableOpacity 
              style={[
                darkStyles.enterButton,
                {
                  backgroundColor: colors.primary,
                  paddingVertical: 14,
                  borderRadius: 12,
                  shadowColor: colors.primary,
                  shadowOffset: {
                    width: 0,
                    height: 4,
                  },
                  shadowOpacity: 0.3,
                  shadowRadius: 6,
                  elevation: 4
                }
              ]} 
              onPress={handleSubmit}
              activeOpacity={0.8}
            >
              <Text style={[darkStyles.enterButtonText, { fontWeight: '600', fontSize: 16 }]}>
                Enter Community
              </Text>
            </TouchableOpacity>
          </Animated.View>

          {!isKeyboardVisible && (
            <Animated.Text 
              style={[
                darkStyles.bottomText,
                {
                  opacity: fadeAnim,
                  transform: [{ translateY: slideAnim }],
                  textAlign: 'center',
                  position: 'absolute',
                  bottom: 40,
                  left: 0,
                  right: 0,
                  paddingHorizontal: 20
                }
              ]}
            >
              A safe space for mental wellness and community support
            </Animated.Text>
          )}
        </Animated.View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
};

export default UsernameSetup;