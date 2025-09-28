const communityPosts = [
  // --- Existing Posts (IDs 1, 2, 3) ---
  {
    id: '1',
    username: 'MindfulJourney',
    authorId: 'user_a', 
    text: 'Today I practiced mindfulness for 10 minutes and it really helped center my thoughts. Small steps count 🌱',
    time: 'Sep 27, 01:14 PM',
    likes: 12,
    comments: 3,
  },
  {
    id: '2',
    username: 'HealingHeart',
    authorId: 'user_b', 
    text: 'Reminder: Its okay to have difficult days. You are not alone in this journey. Tomorrow is a new opportunity. 💙',
    time: 'Sep 27, 11:14 AM',
    likes: 24,
    comments: 8,
  },
  {
    id: '3',
    username: 'KindCloud94',
    authorId: 'user_c', 
    text: "I've been feeling really drained lately. It's hard to get out of bed, but I managed to drink a glass of water this morning. Celebrating that small win! What was your small win today? I need some positive inspiration. #SmallWins #Motivation",
    time: 'Sep 27, 04:30 PM',
    likes: 53,
    comments: 14,
  },
];

export const fetchAllPost = (req,res)=>{
    // Simulate a successful API response
    res.status(200).json({
        success: true,
        data: communityPosts,
        message: 'Successfully fetched community posts.'
    });
};

// Example for a front-end mock or simplified express route:
// app.get('/api/posts', fetchAllPost);