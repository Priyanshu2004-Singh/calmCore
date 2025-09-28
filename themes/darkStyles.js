import { StyleSheet, Dimensions, Platform } from 'react-native';

const { width } = Dimensions.get('window');

export const DARK_THEME = {
  background: '#121212',
  surface: '#1E1E1E',
  card: '#2C2C2C',
  primary: '#74B9FF', // Light Blue - Accent
  text: '#E0E0E0',
  textSecondary: '#A8A8A8',
  border: '#333333',
  systemMessageBg: '#333333', // Renamed for clarity
  buttonText: '#FFFFFF',
  placeholder: '#666666',
};

export const colors = DARK_THEME;

// --- DARK THEME STYLES ---
export const darkStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  // Setup Screen Styles
  setupContainer: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  setupContent: {
    alignItems: 'center',
    width: '100%',
  },
  calmCoreTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: 40,
  },
  setupCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 24,
    width: '100%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
    marginBottom: 40,
    borderWidth: 1,
    borderColor: colors.border,
  },
  setupCardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 16,
    textAlign: 'center',
  },
  setupInput: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    marginBottom: 12,
    color: colors.text,
    backgroundColor: colors.surface,
  },
  setupDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 24,
  },
  enterButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  enterButtonText: {
    color: colors.buttonText,
    fontSize: 16,
    fontWeight: '600',
  },
  bottomText: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
  },

  // Header Styles
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  logoText: {
    color: colors.buttonText,
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
  headerSubtitle: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  headerRight: {
    fontSize: 10,
    color: colors.textSecondary,
  },

  // Section Tabs
  sectionTabs: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingHorizontal: 10,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  sectionTab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
    paddingHorizontal: 5,
  },
  activeSectionTab: {
    borderBottomColor: colors.primary,
  },
  sectionTabText: {
    fontSize: 13,
    color: colors.textSecondary,
    marginLeft: 6,
    fontWeight: '500',
    ...Platform.select({
      ios: { fontFamily: 'System' },
      android: { fontFamily: 'Roboto' },
    }),
  },
  activeSectionTabText: {
    color: colors.primary,
    fontWeight: '600',
  },

  // Content Container
  contentContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },

  // Chat Styles
  messagesList: {
    flex: 1,
    backgroundColor: colors.background,
  },
  messagesContent: {
    padding: 16,
  },
  messageContainer: {
    padding: 12,
    borderRadius: 16,
    marginBottom: 12,
    maxWidth: '85%',
    alignSelf: 'center',
  },
  systemMessage: {
    backgroundColor: colors.systemMessageBg,
    alignSelf: 'center',
  },
  userMessage: {
    backgroundColor: colors.primary,
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 14,
    color: colors.buttonText,
    marginBottom: 4,
  },
  systemMessageText: {
    fontSize: 14,
    color: colors.text,
    marginBottom: 4,
  },
  messageTime: {
    fontSize: 11,
    color: colors.placeholder,
    textAlign: 'center',
  },
  chatInputContainer: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: colors.surface,
    alignItems: 'flex-end',
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  chatInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 12 : 10,
    paddingBottom: Platform.OS === 'ios' ? 12 : 10,
    marginRight: 8,
    maxHeight: 100,
    color: colors.text,
    backgroundColor: colors.background,
  },
  sendButton: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Posts Styles
  createPostCard: {
    backgroundColor: colors.card,
    margin: 16,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
    borderWidth: 1,
    borderColor: colors.border,
  },
  createPostInput: {
    minHeight: 80,
    textAlignVertical: 'top',
    fontSize: 16,
    color: colors.text,
  },
  createPostFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  characterCount: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  sharePostButton: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  sharePostButtonText: {
    color: colors.buttonText,
    fontSize: 14,
    fontWeight: '600',
  },
  postCard: {
    backgroundColor: colors.card,
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  postUsername: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.primary,
  },
  postTime: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  postText: {
    fontSize: 16,
    color: colors.text,
    lineHeight: 22,
    marginBottom: 12,
  },
  postActions: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 24,
  },
  actionText: {
    fontSize: 12,
    color: colors.textSecondary,
    marginLeft: 4,
  },

  // Events Styles
  pointsCard: {
    backgroundColor: colors.primary,
    margin: 16,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
  },
  pointsCardTitle: {
    color: colors.buttonText,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  pointsCardValue: {
    color: colors.buttonText,
    fontSize: 32,
    fontWeight: 'bold',
  },
  eventCard: {
    backgroundColor: colors.card,
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    flex: 1,
  },
  eventPoints: {
    backgroundColor: '#387B38',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  pointsText: {
    fontSize: 12,
    color: '#A5D6A7',
    fontWeight: '600',
  },
  eventDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 16,
  },
  participateButton: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
  },
  participateButtonText: {
    color: colors.buttonText,
    fontSize: 14,
    fontWeight: '600',
  },

  // Badges Styles
  badgeRow: {
    justifyContent: 'space-between',
    marginBottom: 16,
    paddingHorizontal: 0,
  },
  badgeCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    width: (width - 48) / 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
    margin: 4,
  },
  badgeCardClaimed: {
    borderWidth: 2,
    borderColor: colors.primary,
  },
  badgeName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 4,
  },
  badgeNameClaimed: {
    color: colors.primary,
  },
  badgeDescription: {
    fontSize: 12,
    color: colors.placeholder,
    textAlign: 'center',
    marginBottom: 12,
  },
  claimButton: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  claimButtonText: {
    color: colors.buttonText,
    fontSize: 12,
    fontWeight: '600',
  },
  claimedBadge: {
    backgroundColor: '#387B38',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  claimedText: {
    color: '#A5D6A7',
    fontSize: 12,
    fontWeight: '600',
  },
});