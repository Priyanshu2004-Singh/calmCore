import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  Modal,
  Platform,
  SafeAreaView,
  Switch,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import EmojiSelector from 'react-native-emoji-selector';

const Colors = {
  background: '#121212',
  cardBackground: '#1E1E1E',
  surface: '#2C2C2C',
  textPrimary: '#F0F0F0',
  textSecondary: '#A0A0A0',
  inputBackground: '#2b2b2b',
  buttonBackground: '#62819F',
  buttonDisabled: '#445878',
  borderColor: 'rgba(255, 255, 255, 0.1)',
  accent: '#74B9FF',
  success: '#A8E6CF',
  error: '#FF8A80',
};

const journalPrompts = [
  "What made you happy today?",
  "What challenged you today?",
  "What are you grateful for?",
  "Describe a moment you want to remember.",
  "What's something you learned today?",
  "How are you feeling right now?",
  "What's your biggest accomplishment today?",
  "What's one thing you'd like to improve?"
];

const tabs = [
  { id: 'my', label: 'My Journal' },
  { id: 'community', label: 'Community' },
  { id: 'featured', label: 'Featured' }
];

// Mock data for Community/Featured tabs (for demonstration)
const mockCommunityEntries = [
  { id: 'c1', date: '2025-10-06', mood: '😇', text: 'Helped a neighbor with groceries today. Small actions make a big difference!', prompt: 'What are you grateful for?', isPublic: true, author: 'MindfulDev' },
  { id: 'c2', date: '2025-10-05', mood: '💪', text: 'Hit a new personal record at the gym. Consistency is key!', prompt: "What's your biggest accomplishment today?", isPublic: true, author: 'FitCoder' },
];

const JournalsPage = () => {
  const [entries, setEntries] = useState([]);
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [mood, setMood] = useState(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [text, setText] = useState('');
  const [prompt, setPrompt] = useState(journalPrompts[0]);
  const [search, setSearch] = useState('');
  const [filteredEntries, setFilteredEntries] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('my');
  const [isPublic, setIsPublic] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [readModalVisible, setReadModalVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    filterEntries(search);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, entries, activeTab]); // Added activeTab to dependency array

  const addEntry = () => {
    if (!mood || text.trim() === '') {
      Alert.alert('Incomplete', 'Please select mood and write your journal entry.');
      return;
    }
    const newEntry = {
      id: Date.now().toString(),
      date: date.toISOString().split('T')[0],
      mood,
      text,
      prompt,
      isPublic,
      author: isPublic ? 'MySelf' : undefined, // Placeholder author if public
    };
    setEntries([newEntry, ...entries]);
    setText('');
    setMood(null);
    setIsPublic(false);
    setDate(new Date());
    setModalVisible(false);
  };

  const filterEntries = (query) => {
    let currentEntries;
    if (activeTab === 'my') {
      currentEntries = entries;
    } else {
      // Use mock data for other tabs
      currentEntries = mockCommunityEntries;
    }

    if (!query) setFilteredEntries(currentEntries);
    else {
      const lowerQuery = query.toLowerCase();
      setFilteredEntries(
        currentEntries.filter(
          (e) =>
            e.text.toLowerCase().includes(lowerQuery) ||
            e.mood?.toLowerCase().includes(lowerQuery) ||
            e.date.includes(lowerQuery) ||
            e.prompt.toLowerCase().includes(lowerQuery)
        )
      );
    }
  };
  
  const getEntriesForActiveTab = () => {
    if (activeTab === 'my') {
      return filteredEntries.length ? filteredEntries : entries;
    } else if (activeTab === 'community' || activeTab === 'featured') {
      // For community and featured, we use mock data filtered by search
      return filteredEntries; 
    }
    return [];
  };

  const renderHeader = () => (
    <SafeAreaView style={{ backgroundColor: Colors.surface }}>
      <View style={styles.header}>
        <Text style={styles.title}>Wellness Journal</Text>
        <Text style={styles.subtitle}>Record your thoughts and feelings</Text>
      </View>
    </SafeAreaView>
  );

  const renderTabs = () => (
    <View style={styles.tabsContainer}>
      {tabs.map(tab => (
        <TouchableOpacity
          key={tab.id}
          style={[styles.tab, activeTab === tab.id && styles.activeTab]}
          onPress={() => setActiveTab(tab.id)}
        >
          <Text style={[styles.tabText, activeTab === tab.id && styles.activeTabText]}>
            {tab.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderEntryCard = ({ item }) => (
    <TouchableOpacity 
      style={styles.entryCard}
      onPress={() => {
        setSelectedEntry(item);
        setReadModalVisible(true);
      }}
    >
      <View style={styles.entryHeader}>
        <View style={styles.entryMeta}>
          <Text style={styles.entryDate}>{item.date}</Text>
          <Text style={styles.entryMood}>{item.mood}</Text>
        </View>
        {item.isPublic && (
          <View style={styles.publicTag}>
            <Text style={styles.publicTagText}>Public</Text>
          </View>
        )}
      </View>
      <Text style={styles.entryPrompt}>{item.prompt}</Text>
      <Text style={styles.entryText} numberOfLines={3}>{item.text}</Text>
      <View style={styles.entryFooter}>
        <Text style={styles.entryAuthor}>{item.author || (activeTab === 'my' ? 'Private Entry' : 'Anonymous')}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderMainContent = () => {
    if (activeTab === 'community' || activeTab === 'featured') {
      return (
        <FlatList
          data={getEntriesForActiveTab()}
          keyExtractor={(item) => item.id}
          renderItem={renderEntryCard}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>
                {loading 
                  ? "Loading entries..." 
                  : "No entries match your search criteria or are available yet."}
              </Text>
            </View>
          }
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      );
    }
    
    // 'My Journal' tab content
    return (
      <FlatList
        data={getEntriesForActiveTab()}
        keyExtractor={(item) => item.id}
        renderItem={renderEntryCard}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              Start your journaling journey today! Tap "+ New Entry" to begin.
            </Text>
          </View>
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    );
  };

  return (
    <View style={styles.container}>
      {renderHeader()}
      {renderTabs()}

      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Search journals, moods, or dates..."
          placeholderTextColor={Colors.textSecondary}
          style={styles.searchInput}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {renderMainContent()}

      {/* Add Entry Button - Only shown on My Journal tab */}
      {activeTab === 'my' && (
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => {
            // Reset modal state before opening
            setText('');
            setMood(null);
            setDate(new Date());
            setPrompt(journalPrompts[0]);
            setIsPublic(false);
            setModalVisible(true);
          }}
        >
          <Text style={styles.addButtonText}>+ New Entry</Text>
        </TouchableOpacity>
      )}

      {/* Read Entry Modal */}
      <Modal
        visible={readModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setReadModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.readModalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Journal Entry</Text>
              <TouchableOpacity
                onPress={() => setReadModalVisible(false)}
                style={styles.closeButton}
              >
                <Text style={styles.closeButtonText}>×</Text>
              </TouchableOpacity>
            </View>
            
            {selectedEntry && (
              <ScrollView style={styles.readModalBody}>
                <View style={styles.entryMetaSection}>
                  <Text style={styles.entryDetailDate}>{selectedEntry.date}</Text>
                  <Text style={styles.entryDetailMood}>{selectedEntry.mood}</Text>
                </View>
                <Text style={styles.entryDetailPrompt}>{selectedEntry.prompt}</Text>
                <Text style={styles.entryDetailText}>{selectedEntry.text}</Text>
                <View style={styles.entryDetailFooter}>
                  <Text style={styles.entryDetailAuthor}>
                    {selectedEntry.author || (activeTab === 'my' ? 'Private Entry' : 'Anonymous')}
                  </Text>
                </View>
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>


      {/* Entry Modal (Create/Add) */}
      <Modal visible={modalVisible} animationType="slide" transparent={true} onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.readModalContent}> {/* Reused readModalContent style */}
            <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 20 }}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>New Journal Entry</Text>
                <TouchableOpacity
                  onPress={() => setModalVisible(false)}
                  style={styles.closeButton}
                >
                  <Text style={styles.closeButtonText}>×</Text>
                </TouchableOpacity>
              </View>

              {/* Date Picker */}
              <TouchableOpacity style={styles.datePickerButton} onPress={() => setShowDatePicker(true)}>
                <Text style={styles.datePickerText}>Date: {date.toDateString()}</Text>
              </TouchableOpacity>
              {showDatePicker && (
                <DateTimePicker
                  value={date}
                  mode="date"
                  display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                  onChange={(event, selectedDate) => {
                    // Fix: On Android, the date picker automatically closes
                    setShowDatePicker(Platform.OS === 'ios');
                    if (selectedDate) setDate(selectedDate);
                  }}
                />
              )}

              {/* Mood selector (emoji or text) */}
              <TouchableOpacity style={styles.moodSelector} onPress={() => setShowEmojiPicker(!showEmojiPicker)}>
                <Text style={styles.moodSelectorText}>{mood ? `Mood: ${mood} (Tap to change)` : 'Select Mood (Tap)'}</Text>
              </TouchableOpacity>
              {showEmojiPicker && (
                <View style={styles.emojiPickerContainer}>
                  <EmojiSelector
                    onEmojiSelected={(emoji) => {
                      setMood(emoji);
                      setShowEmojiPicker(false);
                    }}
                    showSearchBar={false}
                    showTabs={true}
                    category="smileys_people"
                    columns={8}
                    placeholder="Search Emojis"
                    emojiSize={28}
                  />
                </View>
              )}

              {/* Prompt selector */}
              <Text style={styles.label}>Prompt</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.promptsContainer}>
                {/* FIX: Changed samplePrompts to the correct variable: journalPrompts */}
                {journalPrompts.map((p) => (
                  <TouchableOpacity 
                    key={p} 
                    onPress={() => setPrompt(p)} 
                    style={[styles.promptButton, prompt === p && styles.promptButtonSelected]}
                  >
                    <Text style={styles.promptButtonText}>{p}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              {/* Journal Text Input */}
              <TextInput
                placeholder={prompt}
                placeholderTextColor={Colors.textSecondary}
                style={styles.textArea}
                multiline
                numberOfLines={6}
                value={text}
                onChangeText={setText}
                textAlignVertical="top"
              />

              {/* Public/Private Toggle */}
              <View style={styles.toggleContainer}>
                <Text style={styles.toggleLabel}>Share Publicly</Text>
                <Switch
                  trackColor={{ false: Colors.inputBackground, true: Colors.accent }}
                  thumbColor={isPublic ? Colors.textPrimary : Colors.textSecondary}
                  ios_backgroundColor={Colors.inputBackground}
                  onValueChange={setIsPublic}
                  value={isPublic}
                />
              </View>

              {/* Save Button */}
              <TouchableOpacity onPress={addEntry} style={styles.saveButton}>
                <Text style={styles.saveButtonText}>Save Entry</Text>
              </TouchableOpacity>

              {/* Cancel Button - Changed style to the original `closeButton` for consistency */}
              <TouchableOpacity onPress={() => setModalVisible(false)} style={{paddingVertical: 12, alignItems: 'center'}}>
                <Text style={styles.closeButtonText}>Cancel</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.background,
    },
    header: {
      padding: 20,
      paddingTop: Platform.OS === 'ios' ? 0 : 20, // Adjusted for SafeAreaView on iOS
      backgroundColor: Colors.surface,
      borderBottomWidth: 1,
      borderBottomColor: Colors.borderColor,
    },
    title: {
      fontSize: 32,
      fontWeight: '800',
      color: Colors.textPrimary,
      marginBottom: 4,
    },
    subtitle: {
      fontSize: 16,
      color: Colors.textSecondary,
      fontWeight: '500',
    },
    tabsContainer: {
      flexDirection: 'row',
      paddingHorizontal: 20,
      paddingVertical: 12,
      backgroundColor: Colors.surface,
      borderBottomWidth: 1,
      borderBottomColor: Colors.borderColor,
    },
    tab: {
      paddingVertical: 8,
      paddingHorizontal: 16,
      marginRight: 12,
      borderRadius: 20,
      backgroundColor: Colors.cardBackground,
    },
    activeTab: {
      backgroundColor: Colors.buttonBackground,
    },
    tabText: {
      color: Colors.textSecondary,
      fontSize: 14,
      fontWeight: '600',
    },
    activeTabText: {
      color: Colors.textPrimary,
    },
    searchContainer: {
      padding: 16,
      paddingBottom: 8,
    },
    searchInput: {
      backgroundColor: Colors.inputBackground,
      borderRadius: 12,
      paddingHorizontal: 16,
      paddingVertical: 12,
      color: Colors.textPrimary,
      fontSize: 16,
      borderWidth: 1,
      borderColor: Colors.borderColor,
    },
    listContent: {
      padding: 16,
      paddingTop: 8,
      paddingBottom: 100, // Extra padding for the floating button
    },
    emptyContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      padding: 40,
    },
    emptyText: {
      color: Colors.textSecondary,
      fontSize: 16,
      textAlign: 'center',
      lineHeight: 24,
    },
    entryCard: {
      backgroundColor: Colors.cardBackground,
      borderRadius: 16,
      padding: 16,
      marginBottom: 16,
      borderWidth: 1,
      borderColor: Colors.borderColor,
      ...Platform.select({
        ios: {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 8,
        },
        android: {
          elevation: 3,
        },
      }),
    },
    entryHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
    },
    entryMeta: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    entryDate: {
      fontSize: 14,
      color: Colors.textSecondary,
      marginRight: 12,
    },
    entryMood: {
      fontSize: 20,
    },
    publicTag: {
      backgroundColor: Colors.accent,
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
    },
    publicTagText: {
      color: Colors.background,
      fontSize: 12,
      fontWeight: '600',
    },
    entryPrompt: {
      fontSize: 15,
      fontStyle: 'italic',
      color: Colors.textSecondary,
      marginBottom: 8,
    },
    entryText: {
      fontSize: 16,
      color: Colors.textPrimary,
      lineHeight: 24,
    },
    entryFooter: {
      marginTop: 12,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingTop: 12,
      borderTopWidth: 1,
      borderTopColor: Colors.borderColor,
    },
    entryAuthor: {
      fontSize: 14,
      color: Colors.textSecondary,
      fontWeight: '500',
    },
    addButton: {
      position: 'absolute',
      bottom: Platform.OS === 'ios' ? 40 : 30,
      right: 20,
      backgroundColor: Colors.buttonBackground,
      borderRadius: 30,
      paddingVertical: 16,
      paddingHorizontal: 24,
      ...Platform.select({
        ios: {
          shadowColor: Colors.buttonBackground,
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
        },
        android: {
          elevation: 8,
        },
      }),
    },
    addButtonText: {
      color: Colors.textPrimary,
      fontWeight: '700',
      fontSize: 16,
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.75)',
      justifyContent: 'center',
      alignItems: 'center',
    },
    readModalContent: {
      backgroundColor: Colors.cardBackground,
      width: '90%',
      maxHeight: '90%',
      borderRadius: 20,
      padding: 0,
      ...Platform.select({
        ios: {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 10 },
          shadowOpacity: 0.25,
          shadowRadius: 10,
        },
        android: {
          elevation: 10,
        },
      }),
    },
    modalHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 20,
      borderBottomWidth: 1,
      borderBottomColor: Colors.borderColor,
    },
    modalTitle: {
      fontSize: 20,
      fontWeight: '700',
      color: Colors.textPrimary,
    },
    closeButton: {
      width: 32,
      height: 32,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 16,
      backgroundColor: Colors.surface,
    },
    closeButtonText: {
      color: Colors.textSecondary,
      fontSize: 24,
      fontWeight: '600',
      marginTop: -2,
    },
    readModalBody: {
      padding: 20,
    },
    entryMetaSection: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 16,
    },
    entryDetailDate: {
      fontSize: 15,
      color: Colors.textSecondary,
      marginRight: 12,
      fontWeight: '500',
    },
    entryDetailMood: {
      fontSize: 24,
    },
    entryDetailPrompt: {
      fontSize: 16,
      color: Colors.textSecondary,
      fontStyle: 'italic',
      marginBottom: 16,
      lineHeight: 24,
    },
    entryDetailText: {
      fontSize: 18,
      color: Colors.textPrimary,
      lineHeight: 28,
    },
    entryDetailFooter: {
      marginTop: 24,
      paddingTop: 16,
      borderTopWidth: 1,
      borderTopColor: Colors.borderColor,
    },
    entryDetailAuthor: {
      fontSize: 15,
      color: Colors.textSecondary,
      fontWeight: '600',
    },
    shareButton: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: Colors.accent,
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 20,
    },
    shareButtonText: {
      color: Colors.background,
      fontSize: 14,
      fontWeight: '600',
      marginLeft: 6,
    },
    datePickerButton: {
      marginBottom: 12,
      marginTop: 15, // Added margin top for spacing
    },
    datePickerText: {
      color: Colors.buttonBackground,
      fontWeight: '600',
      fontSize: 16,
    },
    moodSelector: {
      backgroundColor: Colors.inputBackground,
      padding: 12,
      borderRadius: 10,
      marginBottom: 15,
    },
    moodSelectorText: {
      color: Colors.textPrimary,
      fontSize: 16,
    },
    emojiPickerContainer: {
        height: 200, // Constrain the height of the emoji picker
        marginBottom: 15,
        backgroundColor: Colors.cardBackground,
        borderRadius: 10,
        overflow: 'hidden',
    },
    label: {
      color: Colors.textPrimary,
      fontWeight: '600',
      marginBottom: 6,
      marginTop: 5,
    },
    promptsContainer: {
      marginBottom: 15,
    },
    promptButton: {
      backgroundColor: Colors.inputBackground,
      borderRadius: 20,
      paddingHorizontal: 12,
      paddingVertical: 8,
      marginRight: 10,
      borderWidth: 1,
      borderColor: Colors.borderColor,
    },
    promptButtonSelected: {
      backgroundColor: Colors.buttonBackground,
      borderColor: Colors.buttonBackground,
    },
    promptButtonText: {
      color: Colors.textPrimary,
      fontWeight: '600',
      fontSize: 14,
    },
    textArea: {
      backgroundColor: Colors.inputBackground,
      color: Colors.textPrimary,
      borderRadius: 12,
      padding: 12,
      fontSize: 16,
      marginBottom: 20,
      minHeight: 120, // Ensure minimum height for multiline input
    },
    saveButton: {
      backgroundColor: Colors.buttonBackground,
      borderRadius: 25,
      paddingVertical: 14,
      alignItems: 'center',
      marginBottom: 10,
    },
    saveButtonText: {
      color: '#fff',
      fontWeight: '700',
      fontSize: 16,
    },
    // The closeButton style (for the CANCEL button) was implicitly defined in the JSX 
    // and is now removed from the JSX to rely on the defined styles object.
    toggleContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 10,
      marginBottom: 20,
      borderTopWidth: 1,
      borderBottomWidth: 1,
      borderColor: Colors.borderColor,
    },
    toggleLabel: {
      color: Colors.textPrimary,
      fontSize: 16,
      fontWeight: '600',
    },
  });

export default JournalsPage;