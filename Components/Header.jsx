import React from 'react';
import { View, Text } from 'react-native';
import { darkStyles } from '../themes/darkStyles.js';

const Header = ({ username }) => (
  <View style={darkStyles.header}>
    <View style={darkStyles.headerLeft}>
      <View style={darkStyles.logo}>
        <Text style={darkStyles.logoText}>C</Text>
      </View>
      <View>
        <Text style={darkStyles.headerTitle}>CalmCore</Text>
        <Text style={darkStyles.headerSubtitle}>Welcome, {username}</Text>
      </View>
    </View>
    <Text style={darkStyles.headerRight}>Mental wellness community</Text>
  </View>
);

export default Header;