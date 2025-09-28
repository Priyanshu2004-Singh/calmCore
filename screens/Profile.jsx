import React, { useState, useEffect, useCallback } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  TouchableOpacity, 
  Dimensions, 
  ActivityIndicator, 
  Platform,
  Alert
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import AsyncStorage from '@react-native-async-storage/async-storage'; 

// --- Dark Themed Color Palette & Constants (Unchanged) ---
const COLORS = {
  primary: '#62819fff',         // Calming Blue (Accent)
  secondary: '#A8E6CF',       // Soft Mint Green (Accent)
  tertiary: '#FFD3B5',        // Soft Coral/Peach (Accent)
  background: '#121212',      // Deep Dark Background (True Dark Mode)
  surface: '#1E1E1E',         // Dark Card/Component Surface
  text: '#E0E0E0',            // Off-White/Light Gray for good contrast
  textSecondary: '#A9A9A9',   // Muted Gray for secondary info
  border: 'rgba(255, 255, 255, 0.1)', // Light, subtle border
  success: '#81C784',         // Muted Green for achievements
  danger: '#FF8A80',          // Soft Red for emergency
  logoutRed: '#E74C3C',       // Explicit red for logout action
};

const SPACING = {
  default: 16,
  large: 24,
  cardPadding: 18,
};

const RADIUS = 12;

// Simulated Mock Data Structure
const mockUser = {
  username: "Guest", // Fallback name
  streak: 0,
  mood: 'Neutral',
  moodEmoji: '😐',
  wellnessScore: 5.0,
  points: 0,
  activityProgress: {
    journalEntries: 0,
    breathingExercises: 0,
  },
  badges: [],
};

// --- Component ---
const Profile = ({navigation}) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Start as false, verify in useEffect
  const [userData, setUserData] = useState(mockUser);
  const [loading, setLoading] = useState(true); // Set to true initially to load data

  // 🎯 FUNCTION TO LOAD USER DATA FROM ASYNCSTORAGE
  const loadUserData = useCallback(async () => {
    setLoading(true);
    try {
      const storedToken = await AsyncStorage.getItem('authToken');
      const storedUsername = await AsyncStorage.getItem('anonymousUsername');
      
      if (storedToken && storedUsername) {
        setIsLoggedIn(true);
        
        // Use the actual logged-in username but keep the mock stats
        // for visual display purposes.
        setUserData(prev => ({
          ...prev, 
          username: storedUsername,
          streak: 14, // Replace with real fetched data later
          points: 0, 
        }));
      } else {
        setIsLoggedIn(false);
        setUserData(mockProfileData);
      }
    } catch (error) {
      console.error("Error loading profile data:", error);
      setIsLoggedIn(false);
      setUserData(mockProfileData);
      Alert.alert("Error", "Could not load user session.");
    } finally {
      setLoading(false);
    }
  }, []);

  // Run on component mount
  useEffect(() => {
    loadUserData();
    // Re-run the data load whenever the component focuses (e.g., navigating back)
    const unsubscribe = navigation.addListener('focus', () => {
      loadUserData();
    });
    return unsubscribe;
  }, [navigation, loadUserData]);


  const onRefresh = () => {
    // Simulates a full data refresh, including re-fetching auth status
    setLoading(true);
    setTimeout(() => {
      loadUserData();
      setLoading(false); 
    }, 1500);
  };
  
  const handleLogout = async () => {
    Alert.alert(
      "Log Out",
      "Are you sure you want to securely log out of CalmCore?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Log Out",
          onPress: async () => {
            await AsyncStorage.clear(); 
            setIsLoggedIn(false); 
            // Navigate to the AuthStack, typically by navigating to 'Login'
            navigation.replace("Login"); 
          },
          style: "destructive"
        }
      ]
    );
  };
  
  // Helper for soft gradient background visualization (Unchanged)
  const getGradientStyle = useCallback((score) => {
    const intensity = score / 10;
    const blue = Math.round(30 + (100 - 30) * intensity);
    const green = Math.round(30 + (100 - 30) * intensity);
    return {
      backgroundColor: `rgb(30, ${green}, ${blue})`,
    };
  }, []);


  // --- Render Sections ---

  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <View style={styles.avatarPlaceholder}>
        {/* Uses the retrieved or mock username */}
        <Text style={styles.avatarText}>{userData.username.charAt(0)}</Text>
      </View>
      <Text style={styles.welcomeText}>
        Your Wellness Journey, <Text style={{ fontWeight: '800', color: COLORS.text }}>{userData.username}</Text>
      </Text>
      <View style={styles.moodIndicator}>
        <Text style={styles.moodEmoji}>{userData.moodEmoji}</Text>
        <Text style={styles.moodText}>{userData.mood}</Text>
      </View>
    </View>
  );

  const renderQuickStats = () => (
    <View style={styles.statsRow}>
      <View style={styles.statCard}>
        <Icon name="fire" size={24} color={COLORS.primary} />
        <Text style={styles.statValue}>{userData.streak} Days</Text>
        <Text style={styles.statLabel}>Current Streak</Text>
      </View>
      
      <TouchableOpacity style={styles.statCard}>
        <Icon name="emoticon-happy-outline" size={24} color={COLORS.secondary} />
        <Text style={styles.statValue}>Check-In</Text>
        <Text style={styles.statLabel}>Today's Mood</Text>
      </TouchableOpacity>
      
      <View style={[styles.statCard, styles.scoreCard, getGradientStyle(userData.wellnessScore * 10)]}>
        <Text style={styles.scoreValue}>{userData.wellnessScore}</Text>
        <Text style={styles.scoreLabel}>Weekly Score</Text>
      </View>
    </View>
  );

  const renderProgressVisualization = () => (
    <View style={styles.cardSection}>
      <Text style={styles.sectionTitle}>Progress Visualization</Text>
      
      <View style={styles.chartPlaceholder}>
        <Text style={styles.placeholderText}>[Mood History Chart Placeholder]</Text>
        <Text style={styles.placeholderCaption}>Smooth curves showing emotional trends over 30 days.</Text>
      </View>

      <View style={styles.activityRow}>
        <View style={styles.activityCard}>
          <Text style={styles.activityValue}>{userData.activityProgress.journalEntries}</Text>
          <Text style={styles.activityLabel}>Journal Entries Logged</Text>
          <View style={[styles.progressBar, { width: `${(userData.activityProgress.journalEntries / 50) * 100}%`, backgroundColor: COLORS.tertiary }]} />
        </View>
        
        <View style={styles.activityCard}>
          <Text style={styles.activityValue}>{userData.activityProgress.breathingExercises}</Text>
          <Text style={styles.activityLabel}>Breathing Exercises</Text>
          <View style={[styles.progressBar, { width: `${(userData.activityProgress.breathingExercises / 50) * 100}%`, backgroundColor: COLORS.secondary }]} />
        </View>
      </View>
    </View>
  );

  const renderAchievements = () => (
    <View style={styles.cardSection}>
      <Text style={styles.sectionTitle}>Wellness Achievements</Text>
      
      <View style={styles.pointsContainer}>
        <Icon name="star-circle" size={30} color={COLORS.primary} />
        <View style={{ marginLeft: 10 }}>
          <Text style={styles.pointsValue}>{userData.points} Points</Text>
          <Text style={styles.pointsMessage}>Great job! Keep nurturing your mind.</Text>
        </View>
      </View>

      <View style={styles.badgeGrid}>
        {/* Use mock badges if logged in, or empty array if logged out/mock */}
        {(isLoggedIn ? mockUser.badges : []).map((badge, index) => (
          <View key={index} style={styles.badgeItem}>
            <Icon name={badge.icon} size={40} color={COLORS.success} style={styles.badgeIcon} />
            <Text style={styles.badgeText}>{badge.name}</Text>
          </View>
        ))}
      </View>
    </View>
  );

  const renderQuickActions = () => (
    <View style={styles.cardSection}>
      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.quickActionsRow}>
        <TouchableOpacity style={styles.quickActionButton}>
          <Icon name="book-open-outline" size={30} color={COLORS.primary} />
          <Text style={styles.quickActionText}>New Journal</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.quickActionButton}>
          <Icon name="face-recognition" size={30} color={COLORS.secondary} />
          <Text style={styles.quickActionText}>Mood Check</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.quickActionButton, styles.emergencyButton]}>
          <Icon name="phone-alert-outline" size={30} color={COLORS.danger} />
          <Text style={[styles.quickActionText, { color: COLORS.danger }]}>Crisis Support</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
  
  const renderSettings = () => (
    <View style={styles.cardSection}>
      <Text style={styles.sectionTitle}>Settings & Privacy</Text>
      
      <TouchableOpacity style={styles.settingItem}>
        <Icon name="eye-off-outline" size={20} color={COLORS.textSecondary} />
        <Text style={styles.settingText}>Privacy Controls</Text>
        <Icon name="chevron-right" size={20} color={COLORS.textSecondary} />
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.settingItem}>
        <Icon name="bell-outline" size={20} color={COLORS.textSecondary} />
        <Text style={styles.settingText}>Notification Preferences</Text>
        <Icon name="chevron-right" size={20} color={COLORS.textSecondary} />
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.settingItem}>
        <Icon name="format-text" size={20} color={COLORS.textSecondary} />
        <Text style={styles.settingText}>Accessibility & Text Size</Text>
        <Icon name="chevron-right" size={20} color={COLORS.textSecondary} />
      </TouchableOpacity>

      {/* Logout Button */}
      <TouchableOpacity style={[styles.settingItem, styles.logoutButton]} onPress={handleLogout}>
        <Icon name="logout" size={22} color={COLORS.logoutRed} />
        <Text style={[styles.settingText, { color: COLORS.logoutRed, fontWeight: '600' }]}>Log Out</Text>
        <Icon name="chevron-right" size={20} color={COLORS.logoutRed} />
      </TouchableOpacity>

      <Text style={styles.footerNote}>Take your time today. We're here for you.</Text>
    </View>
  );


  // --- Main Render with Auth Gate ---
  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 50 }} />
        <Text style={{color: COLORS.textSecondary, marginTop: 10}}>Checking session...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Conditional rendering based on login status */}
      {isLoggedIn ? (
        <>
          <ScrollView 
            contentContainerStyle={styles.scrollViewContent}
            showsVerticalScrollIndicator={false}
            onScroll={(e) => {
              if (e.nativeEvent.contentOffset.y < -100 && !loading) {
                onRefresh();
              }
            }}
            scrollEventThrottle={16}
          >
            {renderHeader()}
            {renderQuickStats()}
            {renderProgressVisualization()}
            {renderAchievements()}
            {renderQuickActions()}
            {renderSettings()}
            
          </ScrollView>
        </>
      ) : (
        // Content displayed when the user is NOT logged in
        <View style={styles.notLoggedInContainer}>
          <Icon name="account-lock-outline" size={60} color={COLORS.primary} />
          <Text style={styles.notLoggedInTitle}>Access Denied</Text>
          <Text style={styles.notLoggedInText}>
            Please log in or register to view your personalized wellness profile.
          </Text>
          <TouchableOpacity 
            style={styles.loginButton} 
            onPress={() => navigation.navigate("Login")} 
          >
            <Text style={styles.loginButtonText}>Log In</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default Profile;

// --- Stylesheet (Only Logout and Container styles relevant to changes are shown) ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background, 
  },
  scrollViewContent: {
    paddingBottom: SPACING.large * 2,
    paddingTop: Platform.OS === 'android' ? 0 : SPACING.large,
  },
  
  // --- NOT LOGGED IN STYLES ---
  notLoggedInContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.large,
  },
  notLoggedInTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: SPACING.default,
  },
  notLoggedInText: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginVertical: SPACING.default,
  },
  loginButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 25,
    paddingHorizontal: 40,
    paddingVertical: 12,
  },
  loginButtonText: {
    color: COLORS.background, 
    fontSize: 16,
    fontWeight: 'bold',
  },
  
  // --- Header Section ---
  headerContainer: {
    paddingHorizontal: SPACING.large,
    paddingVertical: SPACING.default,
    alignItems: 'center',
    marginTop:30
  },
  avatarPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.default,
    ...Platform.select({
      ios: { shadowColor: COLORS.primary, shadowOpacity: 0.4, shadowRadius: 15, shadowOffset: { height: 5, width: 0 } },
      android: { elevation: 8, shadowColor: COLORS.primary },
    }),
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.background,
  },
  welcomeText: {
    fontSize: 18,
    color: COLORS.textSecondary,
    marginBottom: 8,
  },

  // --- Settings ---
  cardSection: {
    backgroundColor: COLORS.surface,
    marginHorizontal: SPACING.large,
    padding: SPACING.large,
    borderRadius: RADIUS,
    marginBottom: SPACING.large,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...Platform.select({
      ios: { shadowColor: '#FFF', shadowOpacity: 0.05, shadowRadius: 8, shadowOffset: { height: 4, width: 0 } },
      android: { elevation: 6 },
    }),
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.default,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  settingText: {
    flex: 1,
    fontSize: 16,
    color: COLORS.text,
    marginLeft: 15,
  },
  logoutButton: {
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    borderBottomWidth: 0, 
    paddingVertical: 12,
  },
  footerNote: {
    marginTop: SPACING.large,
    fontSize: 14,
    textAlign: 'center',
    color: COLORS.textSecondary,
    fontStyle: 'italic',
  },

  // --- Other styles need to be included here for the component to work fully ---
  // (e.g., moodIndicator, statsRow, scoreCard, chartPlaceholder, activityCard, etc.)

  // Placeholder styles included for brevity and context:
  moodIndicator: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, 
    paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20, borderColor: COLORS.border, 
    borderWidth: 1,
  },
  moodEmoji: { fontSize: 18, marginRight: 6, },
  moodText: { fontSize: 16, fontWeight: '600', color: COLORS.text, },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: SPACING.large, marginBottom: SPACING.large, },
  statCard: { flex: 1, backgroundColor: COLORS.surface, borderRadius: RADIUS, padding: SPACING.cardPadding, marginHorizontal: SPACING.default / 2, alignItems: 'center', borderWidth: 1, borderColor: COLORS.border, },
  statValue: { fontSize: 22, fontWeight: '700', color: COLORS.text, marginTop: 5, },
  statLabel: { fontSize: 12, color: COLORS.textSecondary, marginTop: 2, textAlign: 'center', },
  scoreCard: { backgroundColor: '#385F81', borderWidth: 0, },
  scoreValue: { fontSize: 24, fontWeight: 'bold', color: COLORS.text, },
  scoreLabel: { fontSize: 12, color: "black", fontWeight: '600', marginTop: 2, },
  chartPlaceholder: { backgroundColor: COLORS.background, height: 150, borderRadius: RADIUS, justifyContent: 'center', alignItems: 'center', marginBottom: SPACING.default, padding: 10, borderWidth: 1, borderColor: COLORS.border, },
  placeholderText: { fontSize: 14, color: COLORS.textSecondary, fontWeight: '600', },
  placeholderCaption: { fontSize: 10, color: COLORS.textSecondary, marginTop: 5, textAlign: 'center', },
  activityRow: { flexDirection: 'row', justifyContent: 'space-between', gap: SPACING.default, },
  activityCard: { flex: 1, paddingVertical: 10, position: 'relative', overflow: 'hidden', },
  activityValue: { fontSize: 20, fontWeight: 'bold', color: COLORS.text, },
  activityLabel: { fontSize: 14, color: COLORS.textSecondary, marginBottom: 8, },
  progressBar: { height: 6, borderRadius: 3, },
  pointsContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.background, padding: SPACING.default, borderRadius: RADIUS, marginBottom: SPACING.large, borderWidth: 1, borderColor: COLORS.border, },
  pointsValue: { fontSize: 22, fontWeight: 'bold', color: COLORS.text, },
  pointsMessage: { fontSize: 14, color: COLORS.textSecondary, },
  badgeGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', },
  badgeItem: { width: '23%', aspectRatio: 1, alignItems: 'center', marginBottom: SPACING.default, backgroundColor: COLORS.background, borderRadius: RADIUS, padding: 8, borderWidth: 1, borderColor: COLORS.border, },
  badgeIcon: { marginBottom: 5, },
  badgeText: { fontSize: 10, textAlign: 'center', color: COLORS.text, fontWeight: '600', },
  quickActionsRow: { flexDirection: 'row', justifyContent: 'space-between', },
  quickActionButton: { flex: 1, paddingVertical: SPACING.default, paddingHorizontal: 8, marginHorizontal: SPACING.default / 2, alignItems: 'center', backgroundColor: COLORS.background, borderRadius: RADIUS, borderWidth: 1, borderColor: COLORS.border, },
  quickActionText: { fontSize: 12, fontWeight: '600', color: COLORS.text, marginTop: 5, textAlign: 'center', },
  emergencyButton: { backgroundColor: 'rgba(255, 138, 128, 0.1)', borderColor: COLORS.danger, borderWidth: 1, },
});