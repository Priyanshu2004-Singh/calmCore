import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, Alert } from 'react-native';
import { darkStyles } from '../themes/darkStyles.js';

const EventsSection = () => {
  const [points, setPoints] = useState(0);

  const events = [
    {
      id: '1',
      title: 'Daily Mindfulness Challenge',
      description: 'Practice 5 minutes of mindfulness today',
      points: 10,
      type: 'daily',
    },
    {
      id: '2',
      title: 'Gratitude Journal',
      description: "Write 3 things you're grateful for",
      points: 15,
      type: 'weekly',
    },
    {
      id: '3',
      title: 'Community Support',
      description: 'Help someone in the community',
      points: 20,
      type: 'social',
    },
  ];

  const participateInEvent = (event) => {
    setPoints(points + event.points);
    Alert.alert('Challenge Completed!', `You earned ${event.points} points! 🎉`);
  };

  const renderEvent = ({ item }) => (
    <View style={darkStyles.eventCard}>
      <View style={darkStyles.eventHeader}>
        <Text style={darkStyles.eventTitle}>{item.title}</Text>
        <View style={darkStyles.eventPoints}>
          <Text style={darkStyles.pointsText}>+{item.points}</Text>
        </View>
      </View>
      <Text style={darkStyles.eventDescription}>{item.description}</Text>
      <TouchableOpacity
        style={darkStyles.participateButton}
        onPress={() => participateInEvent(item)}
      >
        <Text style={darkStyles.participateButtonText}>Participate</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={darkStyles.contentContainer}>
      <View style={darkStyles.pointsCard}>
        <Text style={darkStyles.pointsCardTitle}>Your Points</Text>
        <Text style={darkStyles.pointsCardValue}>{points}</Text>
      </View>
      <FlatList
        data={events}
        renderItem={renderEvent}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default EventsSection;