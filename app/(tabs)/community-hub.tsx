import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    RefreshControl,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Card from '../../components/ui/Card';
import AppText from '../../components/ui/Text';

interface Message {
  id: string;
  senderName: string;
  content: string;
  timestamp: string;
  unreadCount: number;
  isOnline: boolean;
}

interface ForumPost {
  id: string;
  authorName: string;
  title: string;
  content: string;
  category: string;
  timestamp: string;
  likes: number;
  replies: number;
}

interface Expert {
  id: string;
  name: string;
  specialization: string;
  rating: number;
  isAvailable: boolean;
  fee: number;
}

export default function CommunityHub() {
  const [currentView, setCurrentView] = useState<'messages' | 'forum' | 'experts'>('messages');
  const [refreshing, setRefreshing] = useState(false);

  const [messages] = useState<Message[]>([
    {
      id: '1',
      senderName: 'Dr. Rajesh Kumar',
      content: 'The soil testing results look good. I recommend...',
      timestamp: '2024-01-24T10:30:00Z',
      unreadCount: 2,
      isOnline: true
    },
    {
      id: '2',
      senderName: 'Ramesh Patel',
      content: 'Thank you for the irrigation advice!',
      timestamp: '2024-01-24T09:15:00Z',
      unreadCount: 0,
      isOnline: false
    }
  ]);

  const [forumPosts] = useState<ForumPost[]>([
    {
      id: '1',
      authorName: 'Suresh Singh',
      title: 'Best practices for organic wheat farming',
      content: 'I have been practicing organic farming for 5 years. Here are some tips...',
      category: 'crops',
      timestamp: '2024-01-24T08:00:00Z',
      likes: 24,
      replies: 8
    },
    {
      id: '2',
      authorName: 'Dr. Anjali Verma',
      title: 'Pest management in monsoon season',
      content: 'With the monsoon approaching, farmers need to prepare...',
      category: 'crops',
      timestamp: '2024-01-23T15:30:00Z',
      likes: 45,
      replies: 12
    }
  ]);

  const [experts] = useState<Expert[]>([
    {
      id: '1',
      name: 'Dr. Rajesh Kumar',
      specialization: 'Soil Science, Crop Nutrition',
      rating: 4.8,
      isAvailable: true,
      fee: 500
    },
    {
      id: '2',
      name: 'Dr. Priya Nayak',
      specialization: 'Plant Pathology, Pest Management',
      rating: 4.9,
      isAvailable: false,
      fee: 600
    }
  ]);

  const onRefresh = async () => {
    setRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffHours < 1) return 'Just now';
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${Math.floor(diffHours / 24)}d ago`;
  };

  const MessageCard = ({ message }: { message: Message }) => (
    <Card style={styles.messageCard} shadow>
      <View style={styles.messageHeader}>
        <View style={styles.messageInfo}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={20} color="white" />
          </View>
          <View style={styles.messageDetails}>
            <AppText variant="body1" weight="semibold">{message.senderName}</AppText>
            <AppText variant="body2" color="textSecondary" numberOfLines={2}>
              {message.content}
            </AppText>
          </View>
        </View>
        <View style={styles.messageStatus}>
          <AppText variant="caption" color="textSecondary">
            {formatTime(message.timestamp)}
          </AppText>
          {message.unreadCount > 0 && (
            <View style={styles.unreadBadge}>
              <AppText variant="caption" style={{ color: 'white', fontSize: 10 }}>
                {message.unreadCount}
              </AppText>
            </View>
          )}
        </View>
      </View>
    </Card>
  );

  const PostCard = ({ post }: { post: ForumPost }) => (
    <Card style={styles.postCard} shadow>
      <View style={styles.postHeader}>
        <AppText variant="body2" weight="medium">{post.authorName}</AppText>
        <View style={styles.categoryBadge}>
          <AppText variant="caption" style={{ color: 'white', fontSize: 10 }}>
            {post.category.toUpperCase()}
          </AppText>
        </View>
      </View>
      
      <AppText variant="body1" weight="semibold" style={styles.postTitle}>
        {post.title}
      </AppText>
      
      <AppText variant="body2" color="textSecondary" numberOfLines={2} style={styles.postContent}>
        {post.content}
      </AppText>

      <View style={styles.postActions}>
        <View style={styles.actionButton}>
          <Ionicons name="heart-outline" size={16} color="#666" />
          <AppText variant="caption" color="textSecondary">{post.likes}</AppText>
        </View>
        <View style={styles.actionButton}>
          <Ionicons name="chatbubble-outline" size={16} color="#666" />
          <AppText variant="caption" color="textSecondary">{post.replies}</AppText>
        </View>
        <AppText variant="caption" color="textSecondary">
          {formatTime(post.timestamp)}
        </AppText>
      </View>
    </Card>
  );

  const ExpertCard = ({ expert }: { expert: Expert }) => (
    <Card style={styles.expertCard} shadow>
      <View style={styles.expertHeader}>
        <View style={styles.expertInfo}>
          <View style={styles.expertAvatar}>
            <Ionicons name="school" size={24} color="#2196F3" />
          </View>
          <View style={styles.expertDetails}>
            <AppText variant="body1" weight="semibold">{expert.name}</AppText>
            <AppText variant="caption" color="textSecondary">{expert.specialization}</AppText>
            <View style={styles.rating}>
              <Ionicons name="star" size={12} color="#FFC107" />
              <AppText variant="caption" color="textSecondary">{expert.rating}</AppText>
            </View>
          </View>
        </View>
        <View style={styles.expertStatus}>
          <View style={[styles.statusBadge, { backgroundColor: expert.isAvailable ? '#4CAF50' : '#F44336' }]}>
            <AppText variant="caption" style={{ color: 'white', fontSize: 10 }}>
              {expert.isAvailable ? 'AVAILABLE' : 'BUSY'}
            </AppText>
          </View>
          <AppText variant="body2" weight="medium" color="primary">
            ₹{expert.fee}
          </AppText>
        </View>
      </View>

      <TouchableOpacity style={[styles.consultButton, !expert.isAvailable && styles.consultButtonDisabled]}>
        <Ionicons name="videocam" size={16} color="white" />
        <AppText variant="body2" weight="medium" style={{ color: 'white' }}>
          Book Consultation
        </AppText>
      </TouchableOpacity>
    </Card>
  );

  const TabButton = ({ view, label, icon }: { view: string; label: string; icon: string }) => (
    <TouchableOpacity
      style={[styles.tabButton, currentView === view && styles.activeTabButton]}
      onPress={() => setCurrentView(view as any)}
    >
      <Ionicons name={icon as any} size={20} color={currentView === view ? '#4CAF50' : '#666'} />
      <AppText variant="caption" weight="medium" style={StyleSheet.flatten([
        styles.tabLabel,
        currentView === view && styles.activeTabLabel
      ])}>
        {label}
      </AppText>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <AppText variant="h2" weight="bold">Community Hub</AppText>
        <AppText variant="body2" color="textSecondary">
          Connect, learn, and grow together
        </AppText>
      </View>

      <View style={styles.tabContainer}>
        <TabButton view="messages" label="Messages" icon="chatbubbles" />
        <TabButton view="forum" label="Forum" icon="people" />
        <TabButton view="experts" label="Experts" icon="school" />
      </View>

      <ScrollView
        style={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {currentView === 'messages' && (
          <View style={styles.messagesContent}>
            <View style={styles.sectionHeader}>
              <AppText variant="body1" weight="semibold">Recent Messages</AppText>
              <TouchableOpacity style={styles.newButton}>
                <Ionicons name="add" size={20} color="white" />
              </TouchableOpacity>
            </View>
            {messages.map(message => (
              <MessageCard key={message.id} message={message} />
            ))}
          </View>
        )}

        {currentView === 'forum' && (
          <View style={styles.forumContent}>
            <View style={styles.sectionHeader}>
              <AppText variant="body1" weight="semibold">Community Forum</AppText>
              <TouchableOpacity style={styles.newButton}>
                <Ionicons name="add" size={20} color="white" />
              </TouchableOpacity>
            </View>
            {forumPosts.map(post => (
              <PostCard key={post.id} post={post} />
            ))}
          </View>
        )}

        {currentView === 'experts' && (
          <View style={styles.expertsContent}>
            <AppText variant="body1" weight="semibold" style={styles.sectionTitle}>
              Agricultural Experts
            </AppText>
            {experts.map(expert => (
              <ExpertCard key={expert.id} expert={expert} />
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  tabButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 8,
    borderRadius: 8,
    marginHorizontal: 4,
  },
  activeTabButton: {
    backgroundColor: '#e8f5e8',
  },
  tabLabel: {
    marginLeft: 6,
    color: '#666',
  },
  activeTabLabel: {
    color: '#4CAF50',
  },
  content: {
    flex: 1,
  },
  messagesContent: {
    padding: 20,
  },
  forumContent: {
    padding: 20,
  },
  expertsContent: {
    padding: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    marginBottom: 16,
  },
  newButton: {
    backgroundColor: '#4CAF50',
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  messageCard: {
    padding: 16,
    marginBottom: 12,
  },
  messageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  messageInfo: {
    flexDirection: 'row',
    flex: 1,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#4CAF50',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  messageDetails: {
    flex: 1,
  },
  messageStatus: {
    alignItems: 'flex-end',
  },
  unreadBadge: {
    backgroundColor: '#F44336',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    marginTop: 4,
    minWidth: 20,
    alignItems: 'center',
  },
  postCard: {
    padding: 16,
    marginBottom: 16,
  },
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryBadge: {
    backgroundColor: '#4CAF50',
    paddingVertical: 2,
    paddingHorizontal: 6,
    borderRadius: 8,
  },
  postTitle: {
    marginBottom: 8,
  },
  postContent: {
    marginBottom: 12,
  },
  postActions: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 8,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  expertCard: {
    padding: 16,
    marginBottom: 16,
  },
  expertHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  expertInfo: {
    flexDirection: 'row',
    flex: 1,
  },
  expertAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#e3f2fd',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  expertDetails: {
    flex: 1,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  expertStatus: {
    alignItems: 'flex-end',
  },
  statusBadge: {
    paddingVertical: 2,
    paddingHorizontal: 6,
    borderRadius: 8,
    marginBottom: 4,
  },
  consultButton: {
    backgroundColor: '#4CAF50',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 8,
  },
  consultButtonDisabled: {
    backgroundColor: '#ccc',
  },
});