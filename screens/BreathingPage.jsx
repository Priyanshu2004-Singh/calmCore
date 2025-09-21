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
} from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import Sound from 'react-native-sound';
import Slider from '@react-native-community/slider';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Tts from 'react-native-tts';

const breathingPatterns = {
  '4-7-8 Breathing': { inhale: 4000, hold: 7000, exhale: 8000 },
  'Box Breathing': { inhale: 4000, hold: 4000, exhale: 4000 },
};

const sessionDurations = [1, 3, 5, 10]; // in minutes

const { width } = Dimensions.get('window');
const circleSize = width * 0.7;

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
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Breathing Exercises</Text>
      </View>

      <View style={styles.optionsContainer}>
        <Text style={styles.sectionTitle}>Technique</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          {Object.keys(breathingPatterns).map((pattern) => (
            <TouchableOpacity
              key={pattern}
              style={[styles.optionButton, selectedPattern === pattern && styles.activeOption]}
              onPress={() => setSelectedPattern(pattern)}
              disabled={isPlaying}
            >
              <Text style={styles.optionText}>{pattern}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.optionsContainer}>
        <Text style={styles.sectionTitle}>Duration (minutes)</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          {sessionDurations.map((duration) => (
            <TouchableOpacity
              key={duration}
              style={[styles.optionButton, selectedDuration === duration && styles.activeOption]}
              onPress={() => setSelectedDuration(duration)}
              disabled={isPlaying}
            >
              <Text style={styles.optionText}>{duration}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.optionsContainer}>
        <Text style={styles.sectionTitle}>Breath Speed</Text>
        <Slider
          minimumValue={0.5}
          maximumValue={2}
          step={0.1}
          disabled={isPlaying}
          value={breathSpeed}
          onValueChange={setBreathSpeed}
          style={{ width: '90%', alignSelf: 'center' }}
        />
      </View>

      <View style={styles.optionContainer}>
        <Text style={styles.sectionTitle}>Guided Voice</Text>
        <TouchableOpacity
          style={[styles.optionButton, isVoiceOn && styles.activeOption]}
          onPress={() => setIsVoiceOn(!isVoiceOn)}
          disabled={isPlaying}
        >
          <Text style={styles.optionText}>{isVoiceOn ? 'On' : 'Off'}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.mainContent}>
        <Animated.View
          style={[styles.breathingCircleContainer, { transform: [{ scale: animatedBackgroundScale }] }]}
        />
        <View style={styles.breathingCircleOuter}>
          <Animated.View style={[styles.breathingCircleInner, { transform: [{ scale: animatedScale }] }]}>
            <Text style={styles.phaseText}>{breathingPhase}</Text>
          </Animated.View>
        </View>
      </View>

      <TouchableOpacity style={styles.playButton} onPress={() => setIsPlaying(!isPlaying)}>
        <Text style={styles.playButtonText}>{isPlaying ? 'Stop Session' : 'Start Session'}</Text>
      </TouchableOpacity>

      <View style={styles.progressContainer}>
        <Text style={styles.progressText}>Total Sessions Completed: {sessionCount}</Text>
      </View>

      <View style={styles.tipContainer}>
        <Text style={styles.tipTitle}>Tip: Diaphragmatic Breathing</Text>
        <Text style={styles.tipText}>
          Place a hand on your belly. As you breathe in, feel your belly expand. This ensures you're using your
          diaphragm, not just your chest.
        </Text>
      </View>

      <Modal visible={showSummary} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Session Summary</Text>
            <Text style={{
                color :"white"
            }}>
              You completed {selectedDuration} minute(s) of {selectedPattern}
            </Text>
            <TouchableOpacity style={styles.modalButton} onPress={() => setShowSummary(false)}>
              <Text style={styles.modalButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default BreathingPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 50,
  },
  header: {
    width: '100%',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ECF0F1',
    textAlign: 'center',
  },
  optionsContainer: {
    width: '100%',
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#BDC3C7',
    marginLeft: 10,
    marginBottom: 10,
  },
  horizontalScroll: {
    flexDirection: 'row',
  },
  optionButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#34495E',
    marginHorizontal: 5,
  },
  activeOption: {
    backgroundColor: '#6A5ACD',
  },
  optionText: {
    color: '#ECF0F1',
    fontWeight: '600',
  },
  optionContainer: {
    width: '100%',
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  mainContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  breathingCircleContainer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#1E1E1E',
    borderRadius: 999,
    opacity: 0.8,
  },
  breathingCircleOuter: {
    width: circleSize + 20,
    height: circleSize + 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1E1E1E',
    borderRadius: (circleSize + 20) / 2,
  },
  breathingCircleInner: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#6A5ACD',
    borderRadius: circleSize / 2,
  },
  phaseText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ECF0F1',
  },
  playButton: {
    paddingVertical: 15,
    paddingHorizontal: 40,
    backgroundColor: '#BB86FC',
    borderRadius: 30,
    marginBottom: 20,
    
  },
  playButtonText: {
    color: '#121212',
    fontSize: 18,
    fontWeight: 'bold',
  },
  progressContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  progressText: {
    fontSize: 16,
    color: '#BDC3C7',
    marginBottom: 5,
  },
  tipContainer: {
    padding: 20,
    backgroundColor: '#2C3E50',
    borderRadius: 15,
    marginHorizontal: 20,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ECF0F1',
    marginBottom: 5,
  },
  tipText: {
    fontSize: 14,
    color: '#BDC3C7',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: '#000000aa',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    padding: 25,
    backgroundColor: '#202020',
    borderRadius: 15,
    width: '70%',
    alignItems: 'center',
  },
  modalTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 15,
  },
  modalButton: {
    marginTop: 20,
    paddingVertical: 10,
    paddingHorizontal: 35,
    backgroundColor: '#6A5ACD',
    borderRadius: 20,
  },
  modalButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
