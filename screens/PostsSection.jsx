import React, { useState, useEffect, useCallback, useMemo } from 'react'; // ADDED useMemo
import { View, Text, TextInput, TouchableOpacity, FlatList, Alert, Platform, ActivityIndicator, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import generateName from "sillyname"; 
import axios from 'axios'; 

// --- Theme/Color Definitions (Unchanged) ---
const colors = {
    primary: '#6200EE',
    background: '#121212',
    surface: '#1E1E1E',
    card: '#272727',
    text: '#E0E0E0',
    textSecondary: '#BDBDBD',
    placeholder: '#8D8D8D',
    danger: '#CF6679',
    buttonText: '#FFFFFF',
    border: '#3A3A3A',
};

// --- API Config (Changed back to 10.0.2.2 for physical device Android debugging) ---
// Using 'localhost' in React Native Android will reference the phone itself, not your Mac/PC.
const API_URL = 'http://localhost:8000/api/fetchAllPost'; 

// --- Axios Fetch Function (Unchanged) ---
export const fetchAllPost = async () => {
    try {
        const response = await axios.get(API_URL);
        
        if (response.data && response.data.success) {
            return response.data.data;
        } else {
            throw new Error(response.data.message || 'Failed to fetch posts due to server logic.');
        }

    } catch (error) {
        console.error('Error fetching posts:', error.message);
        throw new Error("Connection failed. Please check your network."); 
    }
};

// --- PostsSection Component ---
const PostsSection = ({ username = 'DefaultUser' }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [newPost, setNewPost] = useState(''); // State for the TextInput
  
  const [commentingPostId, setCommentingPostId] = useState(null);
  const [commentInput, setCommentInput] = useState('');

  // Use useCallback to create a memoized function for fetching data (Unchanged)
  const loadPosts = useCallback(async () => {
    setLoading(true);
    setHasError(false);
    try {
      const fetchedPosts = await fetchAllPost();
      setPosts(fetchedPosts);
    } catch (error) {
      setPosts([]);
      setHasError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial data fetch on component mount (Unchanged)
  useEffect(() => {
    loadPosts();
  }, [loadPosts]); 

// ------------------------------------
// 1. Post Submission Logic (Unchanged)
// ------------------------------------
  const sharePost = () => {
    const randomName = generateName();

    if (newPost.trim()) {
      const post = {
        id: Date.now().toString(),
        username: randomName,
        authorId: username,
        text: newPost.trim(),
        time:
          new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) +
          ', ' +
          new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        likes: 0,
        comments: 0,
      };
      setPosts([post, ...posts]);
      setNewPost('');
    }
  };

// ------------------------------------
// 2 & 3. Comment and Like Logic (Unchanged)
// ------------------------------------
  const handleCommentSubmit = () => {
    if (!commentInput.trim()) {
      Alert.alert('Comment is empty', 'Please write something before submitting.');
      return;
    }

    setPosts(prevPosts =>
      prevPosts.map(post => {
        if (post.id === commentingPostId) {
          return { ...post, comments: post.comments + 1 };
        }
        return post;
      })
    );
    
    Alert.alert('Comment Sent!', 'Your anonymous comment has been added. Thanks for contributing!');
    setCommentInput('');
    setCommentingPostId(null);
  };
  
  const handleLike = (postId) => {
    setPosts(prevPosts =>
      prevPosts.map(post => {
        if (post.id === postId) {
          return { ...post, likes: post.likes + 1 };
        }
        return post;
      })
    );
  };

// ------------------------------------
// 4. Render Functions
// ------------------------------------

  const renderCommentInput = () => {
    if (!commentingPostId) return null;

    return (
      <View style={modernStyles.commentInputOverlay}>
        <Text style={modernStyles.commentOverlayTitle}>Replying to Post</Text>
        <TextInput
          style={modernStyles.commentTextInput}
          placeholder="Type your anonymous reply..."
          placeholderTextColor={colors.placeholder}
          value={commentInput}
          onChangeText={setCommentInput}
          autoFocus
          multiline
        />
        <View style={modernStyles.commentFooter}>
            <TouchableOpacity 
                style={[modernStyles.commentButton, modernStyles.commentCancelButton]} 
                onPress={() => {
                  setCommentInput('');
                  setCommentingPostId(null);
                }}
            >
                <Text style={modernStyles.commentButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity 
                style={modernStyles.commentButton} 
                onPress={handleCommentSubmit}
            >
                <Text style={modernStyles.commentButtonText}>Comment</Text>
            </TouchableOpacity>
        </View>
      </View>
    );
  };

  const renderPost = ({ item }) => {
    const isMyPost = item.authorId === username; 

    return (
      <View style={[
        modernStyles.postCard, 
        isMyPost && modernStyles.myPostCard
      ]}>
        {/* Post rendering logic (Unchanged) */}
        <View style={modernStyles.postHeader}>
          <View style={[
            modernStyles.avatarPlaceholder,
            isMyPost && modernStyles.myPostAvatar
          ]}>
            <Text style={modernStyles.avatarText}>{item.username.charAt(0)}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={modernStyles.postUsername}>{item.username}</Text>
                {isMyPost && (
                    <View style={modernStyles.myPostBadge}>
                        <Text style={modernStyles.myPostBadgeText}>You</Text>
                    </View>
                )}
            </View>
            <Text style={modernStyles.postTime}>{item.time}</Text>
          </View>
          <Icon name="dots-horizontal" size={24} color={colors.textSecondary} />
        </View>
        
        {/* Post Content */}
        <Text style={modernStyles.postText}>{item.text}</Text>
        
        {/* Action Bar */}
        <View style={modernStyles.actionSeparator} />
        <View style={modernStyles.postActions}>
          <TouchableOpacity 
              style={modernStyles.actionButton} 
              onPress={() => handleLike(item.id)}
          >
            <Icon name="heart-outline" size={20} color={colors.textSecondary} /> 
            <Text style={modernStyles.actionText}>{item.likes}</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
              style={modernStyles.actionButton}
              onPress={() => {
                  setCommentingPostId(item.id);
                  setCommentInput('');
              }}
          >
            <Icon name="comment-outline" size={20} color={colors.textSecondary} />
            <Text style={modernStyles.actionText}>{item.comments} Comments</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={modernStyles.actionButton}>
            <Icon name="share-outline" size={20} color={colors.textSecondary} />
            <Text style={modernStyles.actionText}>Share</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  // FIX: Use useMemo to define the ListHeaderComponent only once
  const ListHeader = useMemo(() => (
      <View style={modernStyles.createPostCard}>
          {/* Use a key to stabilize the component, though useMemo usually handles the re-render issue */}
          <TextInput
              key="post-input" 
              style={modernStyles.createPostInput}
              placeholder="Share a positive thought..."
              placeholderTextColor={colors.placeholder}
              // The next two props are the most critical for keeping the keyboard open
              value={newPost}
              onChangeText={setNewPost} 
              multiline
              maxLength={1000}
          />
          <View style={modernStyles.createPostFooter}>
              <Text style={modernStyles.characterCount}>{newPost.length}/1000 characters</Text>
              <TouchableOpacity 
                  style={modernStyles.sharePostButton} 
                  onPress={sharePost}
                  disabled={!newPost.trim()}
              >
                  <Text style={modernStyles.sharePostButtonText}>Post</Text>
              </TouchableOpacity>
          </View>
      </View>
  ), [newPost, sharePost]); // Dependency array: only re-render when newPost or sharePost changes

  if (loading) {
    return (
      <View style={[modernStyles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={{ color: colors.textSecondary, marginTop: 10 }}>Loading community feed...</Text>
      </View>
    );
  }
  
  if (hasError) {
    return (
      <View style={[modernStyles.container, { justifyContent: 'center', alignItems: 'center', padding: 30 }]}>
        <Icon name="alert-circle-outline" size={50} color={colors.danger} />
        <Text style={{ color: colors.text, fontSize: 18, marginTop: 15, textAlign: 'center' }}>
          Connection Error
        </Text>
        <Text style={{ color: colors.textSecondary, fontSize: 14, marginTop: 5, marginBottom: 20, textAlign: 'center' }}>
          Couldn't connect to the server. Please check your internet and try again.
        </Text>
        <TouchableOpacity 
          style={modernStyles.retryButton} 
          onPress={() => loadPosts()} 
        >
          <Text style={modernStyles.retryButtonText}>Try Again</Text>
        </TouchableOpacity>
      </View>
    );
  }


  return (
    <View style={modernStyles.container}>
      <FlatList
        data={posts}
        renderItem={renderPost}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        // FIX: Pass the memoized component reference
        ListHeaderComponent={ListHeader} 
      />
      
      {renderCommentInput()}
    </View>
  );
};

// ------------------------------------
// MODERN UI STYLES (Unchanged)
// ------------------------------------
const modernStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    // ... all other styles remain unchanged ...
    retryButton: {
        backgroundColor: colors.primary,
        borderRadius: 25,
        paddingHorizontal: 30,
        paddingVertical: 12,
        marginTop: 10,
    },
    retryButtonText: {
        color: colors.buttonText,
        fontSize: 16,
        fontWeight: 'bold',
    },

    createPostCard: {
      backgroundColor: colors.card,
      margin: 16,
      borderRadius: 16,
      padding: 16,
      shadowColor: colors.primary, 
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 8,
      borderWidth: 1,
      borderColor: colors.border,
      marginBottom: 10,
    },
    createPostInput: {
      minHeight: 100,
      textAlignVertical: 'top',
      fontSize: 16,
      color: colors.text,
      padding: 0,
    },
    createPostFooter: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 16,
    },
    characterCount: {
      fontSize: 12,
      color: colors.textSecondary,
    },
    sharePostButton: {
      backgroundColor: colors.primary,
      borderRadius: 24,
      paddingHorizontal: 25,
      paddingVertical: 10,
    },
    sharePostButtonText: {
      color: colors.buttonText,
      fontSize: 15,
      fontWeight: '700',
    },

    postCard: {
      backgroundColor: colors.card,
      marginHorizontal: 16,
      marginBottom: 16,
      borderRadius: 12,
      padding: 18,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 4,
      elevation: 4,
      borderWidth: 1,
      borderColor: colors.border,
    },
    myPostCard: {
      borderColor: colors.primary,
      borderWidth: 2,
    },
    postHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 12,
    },
    avatarPlaceholder: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 12,
    },
    myPostAvatar: {
        backgroundColor: colors.primary,
    },
    avatarText: {
      color: colors.buttonText,
      fontSize: 18,
      fontWeight: 'bold',
    },
    postUsername: {
      fontSize: 16,
      fontWeight: '700',
      color: colors.text,
      marginRight: 8,
    },
    myPostBadge: {
        backgroundColor: colors.primary,
        borderRadius: 4,
        paddingHorizontal: 6,
        paddingVertical: 2,
    },
    myPostBadgeText: {
        fontSize: 10,
        fontWeight: 'bold',
        color: colors.buttonText,
    },
    postTime: {
      fontSize: 12,
      color: colors.textSecondary,
    },
    postText: {
      fontSize: 17,
      color: colors.text,
      lineHeight: 25,
      marginBottom: 16,
      marginTop: 8,
    },

    actionSeparator: {
        height: 1,
        backgroundColor: colors.border,
        marginBottom: 12,
    },
    postActions: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    actionButton: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 10,
      paddingVertical: 5,
    },
    actionText: {
      fontSize: 14,
      color: colors.textSecondary,
      marginLeft: 6,
      fontWeight: '600',
    },

    commentInputOverlay: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: colors.surface,
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
      padding: 16,
      paddingBottom: Platform.OS === 'ios' ? 30 : 16,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: -2 },
      shadowOpacity: 0.5,
      shadowRadius: 10,
      elevation: 20,
    },
    commentOverlayTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.text,
      marginBottom: 10,
    },
    commentTextInput: {
        minHeight: 60,
        textAlignVertical: 'top',
        fontSize: 16,
        color: colors.text,
        backgroundColor: colors.background,
        borderRadius: 12,
        padding: 12,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: colors.border,
    },
    commentFooter: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
      marginTop: 5,
    },
    commentButton: {
      backgroundColor: colors.primary,
      borderRadius: 24,
      paddingHorizontal: 20,
      paddingVertical: 10,
      marginLeft: 10,
    },
    commentCancelButton: {
        backgroundColor: colors.border,
    },
    commentButtonText: {
      color: colors.buttonText,
      fontSize: 14,
      fontWeight: '600',
    }
});

export default PostsSection;