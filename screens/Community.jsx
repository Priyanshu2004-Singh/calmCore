// Community.js
import React, { useState } from 'react';
import UsernameSetup from '../Components/UsernameSetup';
import CommunityChat from '../Components/CommunityChat';

const Community = () => {
  const [username, setUsername] = useState(null);

  return username ? (
    <CommunityChat username={username} />
  ) : (
    <UsernameSetup onComplete={setUsername} />
  );
};

export default Community;
