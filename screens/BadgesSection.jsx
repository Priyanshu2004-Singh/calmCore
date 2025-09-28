 import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, Alert, Dimensions } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { darkStyles, colors } from '../themes/darkStyles.js';

const { width } = Dimensions.get('window');

const BadgesSection = () => {
  const [badges, setBadges] = useState([
    {
      id: '1',
      name: 'First Steps',
      description: 'Joined the community',
      claimed: true,
      icon: 'medal',
    },
    {
      id: '2',
      name: 'Mindful Warrior',
      description: 'Completed 5 mindfulness sessions',
      claimed: false,
      icon: 'brain',
    },
    {
      id: '3',
      name: 'Community Helper',
      description: 'Helped 3 community members',
      claimed: false,
      icon: 'account-heart',
    },
    {
      id: '4',
      name: 'Consistent Learner',
      description: '7-day streak',
      claimed: false,
      icon: 'calendar-check',
    },
  ]);

  const claimBadge = (badgeId) => {
    setBadges(
      badges.map((badge) =>
        badge.id === badgeId ? { ...badge, claimed: true } : badge,
      ),
    );
    Alert.alert('Badge Claimed!', 'Congratulations on your achievement! 🏆');
  };

  const renderBadge = ({ item }) => (
    <View style={[darkStyles.badgeCard, item.claimed && darkStyles.badgeCardClaimed]}>
      <Icon
        name={item.icon}
        size={40}
        color={item.claimed ? colors.primary : colors.textSecondary}
      />
      <Text
        style={[darkStyles.badgeName, item.claimed && darkStyles.badgeNameClaimed]}
      >
        {item.name}
      </Text>
      <Text style={darkStyles.badgeDescription}>{item.description}</Text>
      {!item.claimed ? (
        <TouchableOpacity
          style={darkStyles.claimButton}
          onPress={() => claimBadge(item.id)}
        >
          <Text style={darkStyles.claimButtonText}>Claim</Text>
        </TouchableOpacity>
      ) : (
        <View style={darkStyles.claimedBadge}>
          <Text style={darkStyles.claimedText}>Claimed</Text>
        </View>
      )}
    </View>
  );

  return (
    <View style={darkStyles.contentContainer}>
      <FlatList
        data={badges}
        renderItem={renderBadge}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={darkStyles.badgeRow}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16 }}
      />
    </View>
  );
};

export default BadgesSection;