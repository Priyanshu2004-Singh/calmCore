import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'react-native';

// Components
import UsernameSetup from '../Components/UsernameSetup.jsx';
import Header from '../Components/Header.jsx';
import SectionTabs from '../Components/SectionTabs.jsx';

// Screens
import ChatSection from './ChatSection.jsx';
import PostsSection from './PostsSection';
import EventsSection from './EventsSection';
import BadgesSection from './BadgesSection';

// Theme
import { darkStyles, colors } from '../themes/darkStyles.js';

const Community = () => {
  const [username, setUsername] = useState(null);
  const [activeSection, setActiveSection] = useState('Chat');

  if (!username) {
    return <UsernameSetup onComplete={setUsername} />;
  }

  const renderContent = () => {
    switch (activeSection) {
      case 'Chat':
        return <ChatSection username={username} />;
      case 'Posts':
        return <PostsSection username={username} />;
      case 'Events':
        // Note: Events and Badges don't currently need the username prop in their logic, but passing it for consistency.
        return <EventsSection username={username} />; 
      case 'Badges':
        return <BadgesSection username={username} />;
      default:
        return <PostsSection username={username} />;
    }
  };

  return (
    <SafeAreaView style={darkStyles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      <Header username={username} />
      <SectionTabs activeSection={activeSection} onSectionChange={setActiveSection} />
      {renderContent()}
    </SafeAreaView>
  );
};

export default Community;