import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { darkStyles, colors } from '../themes/darkStyles.js';

const SectionTabs = ({ activeSection, onSectionChange }) => {
  const tabs = [
    { name: 'Chat', icon: 'chat-outline' },
    { name: 'Posts', icon: 'note-text-outline' },
    { name: 'Events', icon: 'calendar-outline' },
    { name: 'Badges', icon: 'trophy-outline' },
  ];

  return (
    <View style={darkStyles.sectionTabs}>
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab.name}
          style={[darkStyles.sectionTab, activeSection === tab.name && darkStyles.activeSectionTab]}
          onPress={() => onSectionChange(tab.name)}
        >
          <Icon
            name={tab.icon}
            size={20}
            color={activeSection === tab.name ? colors.primary : colors.textSecondary}
          />
          <Text
            style={[
              darkStyles.sectionTabText,
              activeSection === tab.name && darkStyles.activeSectionTabText,
            ]}
          >
            {tab.name}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default SectionTabs;