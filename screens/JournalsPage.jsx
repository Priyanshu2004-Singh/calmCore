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
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import EmojiSelector from 'react-native-emoji-selector'; // optional: install for emoji selector

const Colors = {
  background: '#121212',
  cardBackground: '#1e1e1e',
  textPrimary: '#F0F0F0',
  textSecondary: '#A0A0A0',
  inputBackground: '#2b2b2b',
  buttonBackground: '#A45DFF',
  buttonDisabled: '#6b4fa3',
  borderColor: '#444444',
};

const samplePrompts = [
  "What made you happy today?",
  "What challenged you today?",
  "What are you grateful for?",
  "Describe a moment you want to remember."
];

const JournalsPage = () => {
  const [entries, setEntries] = useState([]);
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [mood, setMood] = useState(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [text, setText] = useState('');
  const [prompt, setPrompt] = useState(samplePrompts[0]);
  const [search, setSearch] = useState('');
  const [filteredEntries, setFilteredEntries] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    filterEntries(search);
  }, [search, entries]);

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
    };
    setEntries([newEntry, ...entries]);
    setText('');
    setMood(null);
    setModalVisible(false);
  };

  const filterEntries = (query) => {
    if (!query) setFilteredEntries(entries);
    else {
      const lowerQuery = query.toLowerCase();
      setFilteredEntries(
        entries.filter(
          (e) =>
            e.text.toLowerCase().includes(lowerQuery) ||
            e.mood?.toLowerCase().includes(lowerQuery) ||
            e.date.includes(lowerQuery)
        )
      );
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.title}>Your Journal</Text>

      {/* Search Bar */}
      <TextInput
        placeholder="Search by text, mood, or date"
        placeholderTextColor={Colors.textSecondary}
        style={styles.searchInput}
        value={search}
        onChangeText={setSearch}
      />

      {/* Entries List */}
      <FlatList
        data={filteredEntries.length ? filteredEntries : entries}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.emptyText}>No journal entries yet!</Text>}
        renderItem={({ item }) => (
          <View style={styles.entryCard}>
            <Text style={styles.entryDate}>{item.date} - Mood: {item.mood}</Text>
            <Text style={styles.entryPrompt}>Prompt: {item.prompt}</Text>
            <Text style={styles.entryText}>{item.text}</Text>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 120 }}
      />

      {/* Add Entry Button */}
      <TouchableOpacity style={styles.addButton} onPress={() => setModalVisible(true)}>
        <Text style={styles.addButtonText}>+ Add Entry</Text>
      </TouchableOpacity>

      {/* Entry Modal */}
      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalBackground}>
          <View style={styles.modalContent}>
            <ScrollView keyboardShouldPersistTaps="handled">
              <Text style={styles.modalTitle}>New Journal Entry</Text>

              {/* Date Picker */}
              <TouchableOpacity style={styles.datePickerButton} onPress={() => setShowDatePicker(true)}>
                <Text style={styles.datePickerText}>Date: {date.toDateString()}</Text>
              </TouchableOpacity>
              {showDatePicker && (
                <DateTimePicker
                  value={date}
                  mode="date"
                  display="spinner"
                  onChange={(event, selectedDate) => {
                    setShowDatePicker(Platform.OS === 'ios');
                    if (selectedDate) setDate(selectedDate);
                  }}
                />
              )}

              {/* Mood selector (emoji or text) */}
              <TouchableOpacity style={styles.moodSelector} onPress={() => setShowEmojiPicker(!showEmojiPicker)}>
                <Text style={styles.moodSelectorText}>{mood ? `Mood: ${mood}` : 'Select Mood'}</Text>
              </TouchableOpacity>
              {showEmojiPicker && (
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
              )}

              {/* Prompt selector */}
              <Text style={styles.label}>Prompt</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.promptsContainer}>
                {samplePrompts.map((p) => (
                  <TouchableOpacity key={p} onPress={() => setPrompt(p)} style={[styles.promptButton, prompt === p && styles.promptButtonSelected]}>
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

              {/* Save Button */}
              <TouchableOpacity onPress={addEntry} style={styles.saveButton}>
                <Text style={styles.saveButtonText}>Save Entry</Text>
              </TouchableOpacity>

              {/* Close Modal */}
              <TouchableOpacity onPress={() => setModalVisible(false)} style={styles.closeButton}>
                <Text style={styles.closeButtonText}>Cancel</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default JournalsPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 20,
    paddingTop: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 15,
    color: Colors.textPrimary,
  },
  searchInput: {
    backgroundColor: Colors.inputBackground,
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: Colors.textPrimary,
    fontSize: 16,
    marginBottom: 15,
  },
  emptyText: {
    color: Colors.textSecondary,
    fontSize: 16,
    textAlign: 'center',
    marginTop: 40,
  },
  entryCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
  },
  entryDate: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 6,
  },
  entryPrompt: {
    fontSize: 14,
    fontStyle: 'italic',
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  entryText: {
    fontSize: 16,
    color: Colors.textPrimary,
  },
  addButton: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    backgroundColor: Colors.buttonBackground,
    borderRadius: 40,
    paddingVertical: 14,
    paddingHorizontal: 20,
    elevation: 6,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 18,
  },
  modalBackground: {
    flex: 1,
    backgroundColor: '#00000099',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  modalContent: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 16,
    padding: 20,
    maxHeight: '90%',
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 15,
    color: Colors.textPrimary,
  },
  datePickerButton: {
    marginBottom: 12,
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
  label: {
    color: Colors.textPrimary,
    fontWeight: '600',
    marginBottom: 6,
  },
  promptsContainer: {
    marginBottom: 15,
  },
  promptButton: {
    backgroundColor: '#444',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginRight: 10,
  },
  promptButtonSelected: {
    backgroundColor: Colors.buttonBackground,
  },
  promptButtonText: {
    color: '#fff',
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
  closeButton: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  closeButtonText: {
    color: Colors.textSecondary,
    fontSize: 16,
  },
});
