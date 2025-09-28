import React from 'react';
import { StyleSheet, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from './screens/Home';
import Community from './screens/Community';
import Resources from './screens/Resources';
import Profile from './screens/Profile';
import Login from './screens/Login';
import Register from './screens/Register';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Welcome from "./screens/Welcome"
import BreathingPage from "./screens/BreathingPage"
import AIWelcome from "./screens/AIWelcome"
import AIChatScreen from "./screens/AIChatScreen"
import ConsultAnonymous from "./screens/ConsultAnonymous"
import AnonymousDetailsForm from "./screens/AnonymousDetailsForm"
import ConsultPage from "./screens/ConsultPage"
import FeedbackPage from "./screens/FeedbackPage"
import JournalsPage from "./screens/JournalsPage"

// Initialize the navigators
const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Create the Tab Navigator component
const MainTabNavigator = () => (
  <Tab.Navigator
    initialRouteName="Home"
    screenOptions={({ route }) => ({
      headerShown: false, // Hide the header for the screens within this navigator
      tabBarShowLabel: true,
      tabBarStyle: styles.tabBar,
      tabBarIcon: ({ color, size }) => {
        let iconName = '';
        if (route.name === 'Home') iconName = 'home-variant';
        else if (route.name === 'Community') iconName = 'account-group';
        else if (route.name === 'Resources') iconName = 'book-open-page-variant';
        else if (route.name === 'Your Profile') iconName = 'account-circle';

        return <Icon name={iconName} size={size} color={color} />;
      },
      tabBarLabelStyle: styles.label,
      // Updated colors for dark theme
      tabBarActiveTintColor: '#BB86FC',
      tabBarInactiveTintColor: '#8E8E93',
    })}
  >
    <Tab.Screen name="Home" component={Home} />
    <Tab.Screen name="Community" component={Community} />
    <Tab.Screen name="Resources" component={Resources} />
    <Tab.Screen name="Your Profile" component={Profile} />
  </Tab.Navigator>
);

const App = () => (
  <NavigationContainer>
    <Stack.Navigator
      initialRouteName="Welcome" // Start on the Login screen
      screenOptions={{ headerShown: false }} // Hide the header for all screens by default
    >
      {/* Screens that do NOT have the bottom tab bar */}
      <Stack.Screen name='Welcome' component={Welcome}/>
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Register" component={Register} />
      <Stack.Screen name="BreathingPage" component={BreathingPage} />
      <Stack.Screen name="AIWelcome" component={AIWelcome} />
      <Stack.Screen name="AIChatScreen" component={AIChatScreen} />
      <Stack.Screen name="ConsultAnonymous" component={ConsultAnonymous} />
      <Stack.Screen name="AnonymousDetailsForm" component ={AnonymousDetailsForm} />
      <Stack.Screen name="ConsultPage" component ={ConsultPage} />
      <Stack.Screen name="FeedbackPage" component ={FeedbackPage} />
      <Stack.Screen name="JournalsPage" component ={JournalsPage} />

      {/* This single screen contains the entire Tab Navigator,
          so the tabs only appear on these nested screens. */}
      <Stack.Screen name="Main" component={MainTabNavigator} />
    </Stack.Navigator>
  </NavigationContainer>
);

export default App;

const styles = StyleSheet.create({
  tabBar: {
    // Updated background color for dark theme
    backgroundColor: '#1C1C1E',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    height: 70,
    paddingBottom: Platform.OS === 'ios' ? 20 : 8,
    paddingTop: 2,
    // Updated shadow color for dark theme
    shadowColor: '#000000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 8,
  },
  label: {
    fontSize: 13,
    marginBottom: 4,
    marginTop: -4,
    fontWeight: '600',
  },
});