import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    Dimensions,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Card from '@/components/ui/Card';
import { IconSymbol } from '@/components/ui/IconSymbol';
import AppText from '@/components/ui/Text';
import { Colors } from '@/constants/Colors';
import { Spacing } from '@/constants/Design';
import { useColorScheme } from '@/hooks/useColorScheme';

const { width } = Dimensions.get('window');

interface FeatureCategory {
  id: string;
  title: string;
  icon: string;
  color: string;
  features: ProfileOption[];
  expanded?: boolean;
}

interface ProfileOption {
  title: string;
  subtitle?: string;
  icon: string;
  onPress: () => void;
  showChevron?: boolean;
  danger?: boolean;
}

interface FarmStat {
  label: string;
  value: string;
  icon: string;
  color: string;
}

export default function ProfileScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const [expandedCategories, setExpandedCategories] = useState<string[]>([]);
  const [user] = useState({
    name: 'Demo Kumar',
    location: 'Khordha, Odisha',
    farmSize: '5.2 acres',
    joinedDate: 'March 2024',
    phone: '+91 98765 43210',
    email: 'demo.farmer@gmail.com',
  });

  function handleSignOut() {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: () => {
            Alert.alert('Signed Out', 'You have been signed out successfully.');
          },
        },
      ]
    );
  }

  const farmStats: FarmStat[] = [
    {
      label: 'Total Products',
      value: '24',
      icon: 'storefront.fill',
      color: colors.success,
    },
    {
      label: 'Active Listings',
      value: '12',
      icon: 'house.fill',
      color: colors.info,
    },
    {
      label: 'Total Orders',
      value: '156',
      icon: 'paperplane.fill',
      color: colors.warning,
    },
    {
      label: 'Revenue',
      value: '₹45,230',
      icon: 'leaf.fill',
      color: colors.primary,
    },
  ];

  const featureCategories: FeatureCategory[] = [
    {
      id: 'financial',
      title: '💰 Financial Management',
      icon: 'dollarsign.circle.fill',
      color: colors.success,
      features: [
        {
          title: 'Income Tracking',
          subtitle: 'Track your farm earnings',
          icon: 'chart.line.uptrend.xyaxis',
          onPress: () => router.push('/financial-management'),
          showChevron: true,
        },
        {
          title: 'Expense Management',
          subtitle: 'Manage farm expenses',
          icon: 'creditcard.fill',
          onPress: () => router.push('/financial-management'),
          showChevron: true,
        },
        {
          title: 'Tax Calculator',
          subtitle: 'Calculate farm income tax',
          icon: 'percent',
          onPress: () => router.push('/financial-management'),
          showChevron: true,
        },
      ],
    },
    {
      id: 'weather',
      title: '🌦️ Weather & Advisory',
      icon: 'cloud.rain.fill',
      color: colors.info,
      features: [
        {
          title: 'Weather Forecast',
          subtitle: 'Real-time weather updates',
          icon: 'cloud.sun.fill',
          onPress: () => router.push('/weather-advisory'),
          showChevron: true,
        },
        {
          title: 'Farm Tasks',
          subtitle: 'Weather-based farming tips',
          icon: 'list.bullet.clipboard',
          onPress: () => router.push('/tasks-new'),
          showChevron: true,
        },
        {
          title: 'Irrigation Tips',
          subtitle: 'Smart irrigation guidance',
          icon: 'drop.fill',
          onPress: () => router.push('/weather-advisory'),
          showChevron: true,
        },
      ],
    },
    {
      id: 'communication',
      title: '💬 Communication & Community',
      icon: 'bubble.left.and.bubble.right.fill',
      color: colors.primary,
      features: [
        {
          title: 'Community Hub',
          subtitle: 'Connect with other farmers',
          icon: 'person.3.fill',
          onPress: () => router.push('/community-hub'),
          showChevron: true,
        },
        {
          title: 'Messages',
          subtitle: 'Chat with buyers and experts',
          icon: 'message.fill',
          onPress: () => router.push('/messages'),
          showChevron: true,
        },
        {
          title: 'Video Calls',
          subtitle: 'Expert consultations',
          icon: 'video.fill',
          onPress: () => Alert.alert('Coming Soon', 'Video calling feature will be available soon!'),
          showChevron: true,
        },
      ],
    },
    {
      id: 'analytics',
      title: '📊 Analytics & Reports',
      icon: 'chart.bar.fill',
      color: colors.warning,
      features: [
        {
          title: 'Quality Reports',
          subtitle: 'AI assessment history',
          icon: 'checkmark.seal.fill',
          onPress: () => router.push('/quality-assessment'),
          showChevron: true,
        },
        {
          title: 'Blockchain Records',
          subtitle: 'Supply chain transparency',
          icon: 'link',
          onPress: () => router.push('/blockchain'),
          showChevron: true,
        },
        {
          title: 'Sales Analytics',
          subtitle: 'Track your performance',
          icon: 'chart.pie.fill',
          onPress: () => Alert.alert('Coming Soon', 'Advanced analytics coming soon!'),
          showChevron: true,
        },
      ],
    },
    {
      id: 'tools',
      title: '🔧 Advanced Tools',
      icon: 'wrench.and.screwdriver.fill',
      color: colors.accent,
      features: [
        {
          title: 'QR Code Manager',
          subtitle: 'Generate and manage QR codes',
          icon: 'qrcode',
          onPress: () => router.push('/qr-codes'),
          showChevron: true,
        },
        {
          title: 'Government Schemes',
          subtitle: 'KALIA, PM-KISAN benefits',
          icon: 'building.columns.fill',
          onPress: () => router.push('/government-schemes'),
          showChevron: true,
        },
        {
          title: 'IoT Integration',
          subtitle: 'Smart farm monitoring',
          icon: 'sensor.fill',
          onPress: () => Alert.alert('Coming Soon', 'IoT integration coming soon!'),
          showChevron: true,
        },
      ],
    },
  ];

  const quickSettings: ProfileOption[] = [
    {
      title: 'Account Settings',
      subtitle: 'Update profile and preferences',
      icon: 'gearshape.fill',
      onPress: () => Alert.alert('Settings', 'Account settings coming soon!'),
      showChevron: true,
    },
    {
      title: 'Notifications',
      subtitle: 'Manage your notifications',
      icon: 'bell.fill',
      onPress: () => Alert.alert('Notifications', 'Notification settings coming soon!'),
      showChevron: true,
    },
    {
      title: 'Help & Support',
      subtitle: 'Get help and contact support',
      icon: 'questionmark.circle.fill',
      onPress: () => Alert.alert('Help', 'Help center coming soon!'),
      showChevron: true,
    },
    {
      title: 'Sign Out',
      subtitle: 'Sign out of your account',
      icon: 'rectangle.portrait.and.arrow.right.fill',
      onPress: handleSignOut,
      showChevron: true,
      danger: true,
    },
  ];

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev => 
      prev.includes(categoryId) 
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const renderFarmStat = (stat: FarmStat, index: number) => (
    <View
      key={index}
      style={[
        styles.statCard,
        { backgroundColor: colors.cardBackground },
      ]}
    >
      <View style={[styles.statIcon, { backgroundColor: `${stat.color}20` }]}>
        <IconSymbol name={stat.icon as any} size={20} color={stat.color} />
      </View>
      <AppText variant="h4" weight="bold" color="text">
        {stat.value}
      </AppText>
      <AppText variant="caption" color="textSecondary">
        {stat.label}
      </AppText>
    </View>
  );

  const renderFeatureCategory = (category: FeatureCategory, index: number) => {
    const isExpanded = expandedCategories.includes(category.id);
    
    return (
      <View key={category.id} style={styles.categoryContainer}>
        <TouchableOpacity
          style={[styles.categoryHeader, { backgroundColor: colors.cardBackground }]}
          onPress={() => toggleCategory(category.id)}
          activeOpacity={0.8}
        >
          <View style={styles.categoryTitleRow}>
            <View style={[styles.categoryIcon, { backgroundColor: `${category.color}20` }]}>
              <IconSymbol name={category.icon as any} size={20} color={category.color} />
            </View>
            <AppText variant="body1" weight="semibold" color="text" style={styles.categoryTitle}>
              {category.title}
            </AppText>
          </View>
          <IconSymbol
            name="chevron.right"
            size={16}
            color={colors.tabIconDefault}
            style={[styles.chevron, isExpanded && styles.chevronExpanded]}
          />
        </TouchableOpacity>
        
        {isExpanded && (
          <View style={styles.categoryContent}>
            {category.features.map((feature, featureIndex) => (
              <TouchableOpacity
                key={featureIndex}
                style={[styles.featureItem, { backgroundColor: colors.cardBackground }]}
                onPress={feature.onPress}
                activeOpacity={0.8}
              >
                <View style={styles.featureContent}>
                  <View style={[styles.featureIcon, { backgroundColor: `${category.color}15` }]}>
                    <IconSymbol name={feature.icon as any} size={16} color={category.color} />
                  </View>
                  <View style={styles.featureText}>
                    <AppText variant="body2" weight="medium" color="text">
                      {feature.title}
                    </AppText>
                    {feature.subtitle && (
                      <AppText variant="caption" color="textSecondary">
                        {feature.subtitle}
                      </AppText>
                    )}
                  </View>
                  {feature.showChevron && (
                    <IconSymbol name="chevron.right" size={14} color={colors.tabIconDefault} />
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>
    );
  };

  const renderQuickSetting = (option: ProfileOption, index: number) => (
    <TouchableOpacity
      key={index}
      style={[
        styles.optionCard,
        { backgroundColor: colors.cardBackground },
        option.danger && { borderColor: colors.error + '30' }
      ]}
      onPress={option.onPress}
      activeOpacity={0.8}
    >
      <View style={styles.optionContent}>
        <View style={[
          styles.optionIcon,
          { backgroundColor: option.danger ? `${colors.error}20` : `${colors.success}20` }
        ]}>
          <IconSymbol
            name={option.icon as any}
            size={20}
            color={option.danger ? colors.error : colors.success}
          />
        </View>
        <View style={styles.optionText}>
          <AppText variant="body1" weight="medium" color={option.danger ? "error" : "text"}>
            {option.title}
          </AppText>
          {option.subtitle && (
            <AppText variant="caption" color="textSecondary">
              {option.subtitle}
            </AppText>
          )}
        </View>
        {option.showChevron && (
          <IconSymbol
            name="chevron.right"
            size={16}
            color={colors.tabIconDefault}
          />
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <Card style={styles.profileCard} shadow>
          <View style={styles.profileHeader}>
            <View style={[styles.avatar, { backgroundColor: colors.success }]}>
              <AppText variant="h2" weight="bold" style={{ color: 'white' }}>
                {user.name.split(' ').map(n => n[0]).join('')}
              </AppText>
            </View>
            <View style={styles.profileInfo}>
              <AppText variant="h3" weight="bold" color="text">
                {user.name}
              </AppText>
              <AppText variant="body2" color="textSecondary">
                {user.location} • {user.farmSize}
              </AppText>
              <AppText variant="caption" color="textSecondary">
                Farming since {user.joinedDate}
              </AppText>
            </View>
          </View>
          
          <View style={styles.contactInfo}>
            <View style={styles.contactItem}>
              <IconSymbol name="phone.fill" size={16} color={colors.info} />
              <AppText variant="body2" color="textSecondary">
                {user.phone}
              </AppText>
            </View>
            <View style={styles.contactItem}>
              <IconSymbol name="envelope.fill" size={16} color={colors.info} />
              <AppText variant="body2" color="textSecondary">
                {user.email}
              </AppText>
            </View>
          </View>
        </Card>

        {/* Farm Statistics */}
        <View style={styles.section}>
          <AppText variant="h4" weight="semibold" color="text" style={styles.sectionTitle}>
            Farm Statistics
          </AppText>
          <View style={styles.statsGrid}>
            {farmStats.map((stat, index) => renderFarmStat(stat, index))}
          </View>
        </View>

        {/* Feature Categories */}
        <View style={styles.section}>
          <AppText variant="h4" weight="semibold" color="text" style={styles.sectionTitle}>
            Features & Tools
          </AppText>
          <View style={styles.categoriesList}>
            {featureCategories.map((category, index) => renderFeatureCategory(category, index))}
          </View>
        </View>

        {/* Quick Settings */}
        <View style={styles.section}>
          <AppText variant="h4" weight="semibold" color="text" style={styles.sectionTitle}>
            Account & Settings
          </AppText>
          <View style={styles.optionsList}>
            {quickSettings.map((option, index) => renderQuickSetting(option, index))}
          </View>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  profileCard: {
    margin: Spacing.lg,
    padding: Spacing.lg,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  profileInfo: {
    flex: 1,
  },
  contactInfo: {
    gap: Spacing.sm,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  section: {
    padding: Spacing.lg,
    paddingTop: 0,
  },
  sectionTitle: {
    marginBottom: Spacing.md,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  statCard: {
    width: (width - Spacing.lg * 2 - Spacing.md) / 2,
    borderRadius: 16,
    padding: Spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
    minHeight: 100,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  categoriesList: {
    gap: Spacing.sm,
  },
  categoryContainer: {
    marginBottom: Spacing.xs,
  },
  categoryHeader: {
    borderRadius: 16,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
  },
  categoryTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  categoryIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  categoryTitle: {
    flex: 1,
  },
  chevron: {
    transform: [{ rotate: '0deg' }],
  },
  chevronExpanded: {
    transform: [{ rotate: '90deg' }],
  },
  categoryContent: {
    paddingLeft: Spacing.md,
    paddingRight: Spacing.md,
    paddingBottom: Spacing.sm,
    gap: Spacing.xs,
  },
  featureItem: {
    borderRadius: 12,
    padding: Spacing.sm,
    marginLeft: Spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
  },
  featureContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  featureIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  featureText: {
    flex: 1,
  },
  optionsList: {
    gap: Spacing.sm,
  },
  optionCard: {
    borderRadius: 16,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  optionIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionText: {
    flex: 1,
  },
  bottomSpacing: {
    height: Spacing.xl,
  },
});