import {
  StyleSheet,
  Text,
  View,
  Animated,
  Dimensions,
  Easing,
  TouchableOpacity,
  ScrollView,
  Modal,
  AppState,
  SafeAreaView,
} from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import Sound from 'react-native-sound';
import Slider from '@react-native-community/slider';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Tts from 'react-native-tts';
import LinearGradient from 'react-native-linear-gradient';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

// Theme colors consistent with the app
const Colors = {
  background: '#121212',
  surface: '#1E1E1E',
  accent: '#74B9FF',
  secondary: '#6C5CE7',
  textPrimary: '#FFFFFF',
  textSecondary: '#B0BEC5',
  success: '#00BF63',
  warning: '#FFB74D',
  border: '#37474F',
};

const breathingPatterns = {
  '4-7-8 Breathing': { 
    inhale: 4000, 
    hold: 7000, 
    exhale: 8000,
    description: 'Relaxing technique for stress relief',
    icon: 'sleep'
  },
  'Box Breathing': { 
    inhale: 4000, 
    hold: 4000, 
    exhale: 4000,
    description: 'Navy SEAL technique for focus',
    icon: 'square-outline'
  },
  'Calm Breathing': { 
    inhale: 5000, 
    hold: 2000, 
    exhale: 7000,
    description: 'Gentle technique for beginners',
    icon: 'heart-pulse'
  },
};

const sessionDurations = [1, 3, 5, 10, 15]; // in minutes

const { width, height } = Dimensions.get('window');
const circleSize = Math.min(width * 0.6, 280);

const backgroundSound = new Sound('ambiet_sound.mp3', Sound.MAIN_BUNDLE, (error) => {
  if (error) {
    console.log('failed to load the sound', error);
  }
});

const BreathingPage = () => {
  const [selectedPattern, setSelectedPattern] = useState('Box Breathing');
  const [selectedDuration, setSelectedDuration] = useState(1);
  const [breathingPhase, setBreathingPhase] = useState('Inhale');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isVoiceOn, setIsVoiceOn] = useState(true);
  const [sessionCount, setSessionCount] = useState(0);
  const [showSummary, setShowSummary] = useState(false);
  const [breathSpeed, setBreathSpeed] = useState(1); // speed multiplier

  const animatedScale = useRef(new Animated.Value(0.5)).current;
  const animatedBackgroundScale = useRef(new Animated.Value(1)).current;

  // Refs for timers and intervals to cleanup properly
  const sessionTimeoutRef = useRef(null);
  const phaseTimeoutRef = useRef(null);
  const animationLoopRef = useRef(null);

  useEffect(() => {
    if (!isPlaying) {
      const moods = ['4-7-8 Breathing', 'Box Breathing'];
      const suggested = moods[Math.floor(Math.random() * moods.length)];
      setSelectedPattern(suggested);
    }
  }, []);

  const { inhale, hold, exhale } = breathingPatterns[selectedPattern];
  const adjustedInhale = inhale / breathSpeed;
  const adjustedHold = hold / breathSpeed;
  const adjustedExhale = exhale / breathSpeed;

  const stopBackgroundAnimation = () => {
    if (animationLoopRef.current) {
      animationLoopRef.current.stop();
      animationLoopRef.current = null;
    }
  };

  const runBackgroundAnimation = () => {
    stopBackgroundAnimation();
    animationLoopRef.current = Animated.loop(
      Animated.sequence([
        Animated.timing(animatedBackgroundScale, {
          toValue: 1.1,
          duration: 2000 / breathSpeed,
          useNativeDriver: true,
        }),
        Animated.timing(animatedBackgroundScale, {
          toValue: 1,
          duration: 2000 / breathSpeed,
          useNativeDriver: true,
        }),
      ])
    );
    animationLoopRef.current.start();
  };

  const runAnimation = () => {
    Animated.sequence([
      Animated.timing(animatedScale, {
        toValue: 1,
        duration: adjustedInhale,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(animatedScale, {
        toValue: 1,
        duration: adjustedHold,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
      Animated.timing(animatedScale, {
        toValue: 0.5,
        duration: adjustedExhale,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start(({ finished }) => {
      if (finished && isPlaying) {
        runAnimation();
      }
    });
  };

  const speakPhase = (text) => {
    if (isVoiceOn) {
      Tts.stop();
      Tts.speak(text);
    }
  };

  const updatePhase = () => {
    const phases = ['Inhale', 'Hold', 'Exhale'];
    const phaseDurations = [adjustedInhale, adjustedHold, adjustedExhale];
    let phaseIndex = 0;

    const nextPhase = () => {
      setBreathingPhase(phases[phaseIndex]);
      speakPhase(phases[phaseIndex]);

      phaseTimeoutRef.current = setTimeout(() => {
        phaseIndex = (phaseIndex + 1) % phases.length;
        if (isPlaying) {
          nextPhase();
        }
      }, phaseDurations[phaseIndex]);
    };

    nextPhase();
  };

  const saveSession = async () => {
    try {
      const storedSessions = await AsyncStorage.getItem('breathingSessions');
      const sessions = storedSessions ? JSON.parse(storedSessions) : [];
      sessions.push({
        date: new Date().toISOString(),
        duration: selectedDuration,
        pattern: selectedPattern,
      });
      await AsyncStorage.setItem('breathingSessions', JSON.stringify(sessions));
      setSessionCount(sessions.length);
    } catch (e) {
      console.error('Failed to save session data:', e);
    }
  };

  const stopSession = (manualStop = true) => {
    setBreathingPhase('Inhale');

    if (sessionTimeoutRef.current) {
      clearTimeout(sessionTimeoutRef.current);
      sessionTimeoutRef.current = null;
    }
    if (phaseTimeoutRef.current) {
      clearTimeout(phaseTimeoutRef.current);
      phaseTimeoutRef.current = null;
    }

    animatedScale.stopAnimation();
    stopBackgroundAnimation();

    // Fade out background sound
    let vol = 0.6;
    const fadeInterval = setInterval(() => {
      if (vol <= 0.1) {
        clearInterval(fadeInterval);
        backgroundSound.stop();
        backgroundSound.setVolume(0.6);
      } else {
        vol -= 0.1;
        backgroundSound.setVolume(vol);
      }
    }, 200);

    Tts.stop();

    saveSession();

    if (manualStop) {
      setIsPlaying(false);
      setShowSummary(true);
    }
  };

  const startSession = () => {
    runAnimation();
    updatePhase();

    const totalDurationMs = selectedDuration * 60 * 1000;
    sessionTimeoutRef.current = setTimeout(() => {
      stopSession(false); // Auto stop, no immediate state update here
      setIsPlaying(false); // State update after stop session
      setShowSummary(true);
    }, totalDurationMs);

    backgroundSound.setNumberOfLoops(-1);
    backgroundSound.setVolume(0.6);
    backgroundSound.play();

    runBackgroundAnimation();
  };

  useEffect(() => {
    if (isPlaying) {
      startSession();
    } else {
      stopSession(false);
    }

    return () => {
      // Cleanup timers and animations on dependency change or unmount
      if (sessionTimeoutRef.current) {
        clearTimeout(sessionTimeoutRef.current);
        sessionTimeoutRef.current = null;
      }
      if (phaseTimeoutRef.current) {
        clearTimeout(phaseTimeoutRef.current);
        phaseTimeoutRef.current = null;
      }
      animatedScale.stopAnimation();
      stopBackgroundAnimation();
      Tts.stop();
      backgroundSound.stop();
    };
  }, [isPlaying, selectedPattern, selectedDuration, isVoiceOn, breathSpeed]);

  // Auto stop session and set playing false when screen loses focus
  useFocusEffect(
    React.useCallback(() => {
      return () => {
        if (isPlaying) {
          stopSession();
          setIsPlaying(false);
        }
      };
    }, [isPlaying])
  );

  // Auto stop when app goes to background
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (nextAppState !== 'active' && isPlaying) {
        stopSession();
        setIsPlaying(false);
      }
    });

    return () => {
      subscription.remove();
    };
  }, [isPlaying]);

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[Colors.background, Colors.surface]}
        style={styles.gradientBackground}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <MaterialCommunityIcons 
              name="lungs" 
              size={32} 
              color={Colors.accent} 
              style={styles.headerIcon}
            />
            <Text style={styles.title}>Breathing Exercises</Text>
            <Text style={styles.subtitle}>Find your calm through mindful breathing</Text>
          </View>

          {/* Technique Selection */}
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>
              <MaterialCommunityIcons name="brain" size={20} color={Colors.accent} /> Technique
            </Text>
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false} 
              style={styles.horizontalScroll}
              contentContainerStyle={styles.horizontalScrollContent}
            >
              {Object.entries(breathingPatterns).map(([pattern, data]) => (
                <TouchableOpacity
                  key={pattern}
                  style={[styles.techniqueCard, selectedPattern === pattern && styles.activeTechniqueCard]}
                  onPress={() => setSelectedPattern(pattern)}
                  disabled={isPlaying}
                >
                  <MaterialCommunityIcons 
                    name={data.icon} 
                    size={24} 
                    color={selectedPattern === pattern ? Colors.textPrimary : Colors.textSecondary} 
                  />
                  <Text style={[styles.techniqueTitle, selectedPattern === pattern && styles.activeTechniqueTitle]}>
                    {pattern}
                  </Text>
                  <Text style={styles.techniqueDescription}>{data.description}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Duration Selection */}
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>
              <MaterialCommunityIcons name="timer-outline" size={20} color={Colors.accent} /> Duration
            </Text>
            <View style={styles.durationContainer}>
              {sessionDurations.map((duration) => (
                <TouchableOpacity
                  key={duration}
                  style={[styles.durationButton, selectedDuration === duration && styles.activeDurationButton]}
                  onPress={() => setSelectedDuration(duration)}
                  disabled={isPlaying}
                >
                  <Text style={[styles.durationText, selectedDuration === duration && styles.activeDurationText]}>
                    {duration}m
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Speed Control */}
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>
              <MaterialCommunityIcons name="speedometer" size={20} color={Colors.accent} /> Speed: {breathSpeed.toFixed(1)}x
            </Text>
            <View style={styles.sliderContainer}>
              <MaterialCommunityIcons name="tortoise" size={20} color={Colors.textSecondary} />
              <Slider
                style={styles.slider}
                minimumValue={0.5}
                maximumValue={2}
                step={0.1}
                disabled={isPlaying}
                value={breathSpeed}
                onValueChange={setBreathSpeed}
                minimumTrackTintColor={Colors.accent}
                maximumTrackTintColor={Colors.border}
                thumbStyle={styles.sliderThumb}
              />
              <MaterialCommunityIcons name="rabbit" size={20} color={Colors.textSecondary} />
            </View>
          </View>

          {/* Voice Control */}
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>
              <MaterialCommunityIcons name="account-voice" size={20} color={Colors.accent} /> Guided Voice
            </Text>
            <TouchableOpacity
              style={[styles.voiceToggle, isVoiceOn && styles.activeVoiceToggle]}
              onPress={() => setIsVoiceOn(!isVoiceOn)}
              disabled={isPlaying}
            >
              <MaterialCommunityIcons 
                name={isVoiceOn ? "volume-high" : "volume-off"} 
                size={24} 
                color={isVoiceOn ? Colors.textPrimary : Colors.textSecondary} 
              />
              <Text style={[styles.voiceText, isVoiceOn && styles.activeVoiceText]}>
                {isVoiceOn ? 'Voice On' : 'Voice Off'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Breathing Circle */}
          <View style={styles.breathingSection}>
            <View style={styles.breathingContainer}>
              <Animated.View
                style={[
                  styles.breathingCircleBackground,
                  { transform: [{ scale: animatedBackgroundScale }] }
                ]}
              />
              <View style={styles.breathingCircleOuter}>
                <Animated.View 
                  style={[
                    styles.breathingCircleInner, 
                    { transform: [{ scale: animatedScale }] }
                  ]}
                >
                  <MaterialCommunityIcons 
                    name="lungs" 
                    size={40} 
                    color={Colors.textPrimary} 
                    style={styles.breathingIcon}
                  />
                  <Text style={styles.phaseText}>{breathingPhase}</Text>
                  <Text style={styles.patternText}>{selectedPattern}</Text>
                </Animated.View>
              </View>
            </View>
          </View>

          {/* Control Button */}
          <TouchableOpacity 
            style={[styles.playButton, isPlaying && styles.stopButton]} 
            onPress={() => setIsPlaying(!isPlaying)}
          >
            <LinearGradient
              colors={isPlaying ? [Colors.warning, '#FF6B6B'] : [Colors.accent, Colors.secondary]}
              style={styles.playButtonGradient}
            >
              <MaterialCommunityIcons 
                name={isPlaying ? "stop" : "play"} 
                size={24} 
                color={Colors.textPrimary} 
              />
              <Text style={styles.playButtonText}>
                {isPlaying ? 'Stop Session' : 'Start Session'}
              </Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Progress */}
          <View style={styles.progressSection}>
            <View style={styles.progressCard}>
              <MaterialCommunityIcons name="trophy" size={24} color={Colors.success} />
              <Text style={styles.progressTitle}>Sessions Completed</Text>
              <Text style={styles.progressNumber}>{sessionCount}</Text>
            </View>
          </View>

          {/* Tip Section */}
          <View style={styles.tipSection}>
            <LinearGradient
              colors={[Colors.surface, Colors.border]}
              style={styles.tipCard}
            >
              <View style={styles.tipHeader}>
                <MaterialCommunityIcons name="lightbulb" size={24} color={Colors.warning} />
                <Text style={styles.tipTitle}>Pro Tip</Text>
              </View>
              <Text style={styles.tipText}>
                Place one hand on your chest and another on your belly. Focus on making the hand on your belly rise more than the one on your chest for deeper, more effective breathing.
              </Text>
            </LinearGradient>
          </View>
        </ScrollView>

        {/* Success Modal */}
        <Modal visible={showSummary} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <LinearGradient
                colors={[Colors.surface, Colors.background]}
                style={styles.modalGradient}
              >
                <MaterialCommunityIcons name="check-circle" size={60} color={Colors.success} />
                <Text style={styles.modalTitle}>Session Complete!</Text>
                <Text style={styles.modalText}>
                  You completed {selectedDuration} minute{selectedDuration > 1 ? 's' : ''} of {selectedPattern}
                </Text>
                <Text style={styles.modalSubtext}>
                  Great job taking time for your mental wellness!
                </Text>
                <TouchableOpacity 
                  style={styles.modalButton} 
                  onPress={() => setShowSummary(false)}
                >
                  <LinearGradient
                    colors={[Colors.accent, Colors.secondary]}
                    style={styles.modalButtonGradient}
                  >
                    <Text style={styles.modalButtonText}>Continue</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </LinearGradient>
            </View>
          </View>
        </Modal>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default BreathingPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  gradientBackground: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 30,
  },
  header: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
  },
  headerIcon: {
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  sectionContainer: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  horizontalScroll: {
    flexDirection: 'row',
  },
  horizontalScrollContent: {
    paddingRight: 20,
  },
  techniqueCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    marginRight: 12,
    minWidth: 140,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  activeTechniqueCard: {
    borderColor: Colors.accent,
    backgroundColor: Colors.accent + '20',
  },
  techniqueTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 4,
  },
  activeTechniqueTitle: {
    color: Colors.textPrimary,
  },
  techniqueDescription: {
    fontSize: 12,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 16,
  },
  durationContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  durationButton: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginBottom: 8,
    borderWidth: 2,
    borderColor: 'transparent',
    minWidth: '18%',
    alignItems: 'center',
  },
  activeDurationButton: {
    borderColor: Colors.accent,
    backgroundColor: Colors.accent + '20',
  },
  durationText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  activeDurationText: {
    color: Colors.textPrimary,
  },
  sliderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  slider: {
    flex: 1,
    marginHorizontal: 16,
    height: 40,
  },
  sliderThumb: {
    backgroundColor: Colors.accent,
    width: 20,
    height: 20,
  },
  voiceToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  activeVoiceToggle: {
    borderColor: Colors.accent,
    backgroundColor: Colors.accent + '20',
  },
  voiceText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginLeft: 12,
  },
  activeVoiceText: {
    color: Colors.textPrimary,
  },
  breathingSection: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  breathingContainer: {
    width: circleSize + 40,
    height: circleSize + 40,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  breathingCircleBackground: {
    position: 'absolute',
    width: circleSize + 20,
    height: circleSize + 20,
    backgroundColor: Colors.surface,
    borderRadius: (circleSize + 20) / 2,
    opacity: 0.3,
  },
  breathingCircleOuter: {
    width: circleSize + 20,
    height: circleSize + 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: (circleSize + 20) / 2,
    borderWidth: 3,
    borderColor: Colors.accent,
  },
  breathingCircleInner: {
    width: circleSize,
    height: circleSize,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.accent,
    borderRadius: circleSize / 2,
  },
  breathingIcon: {
    marginBottom: 8,
  },
  phaseText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  patternText: {
    fontSize: 14,
    color: Colors.textPrimary,
    opacity: 0.8,
    textAlign: 'center',
  },
  playButton: {
    marginHorizontal: 20,
    marginBottom: 24,
    borderRadius: 25,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  stopButton: {
    shadowColor: Colors.warning,
  },
  playButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 32,
  },
  playButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginLeft: 8,
  },
  progressSection: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  progressCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  progressTitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginVertical: 8,
  },
  progressNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.success,
  },
  tipSection: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  tipCard: {
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  tipTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginLeft: 8,
  },
  tipText: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    marginHorizontal: 20,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
  },
  modalGradient: {
    padding: 30,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginTop: 16,
    marginBottom: 12,
    textAlign: 'center',
  },
  modalText: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 8,
    lineHeight: 22,
  },
  modalSubtext: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 24,
    fontStyle: 'italic',
  },
  modalButton: {
    borderRadius: 25,
    overflow: 'hidden',
  },
  modalButtonGradient: {
    paddingVertical: 14,
    paddingHorizontal: 32,
  },
  modalButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    textAlign: 'center',
  },
});
