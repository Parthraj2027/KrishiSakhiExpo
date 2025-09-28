import { router } from 'expo-router';
import React from 'react';
import {
    Alert,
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

interface MoreOption {
  title: string;
  subtitle?: string;
  icon: string;
  color: string;
  onPress: () => void;
  badge?: string;
}

export default function MoreScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const moreOptions: MoreOption[] = [
    // Core Features
    {
      title: 'Farm Tasks',
      subtitle: 'Manage your daily farming activities',
      icon: 'list.bullet.clipboard.fill',
      color: colors.warning,
      onPress: () => router.push('/tasks-new'),
    },
    {
      title: 'Messages & Community',
      subtitle: 'Chat with buyers and farmers',
      icon: 'message.fill',
      color: '#6366F1',
      onPress: () => router.push('/messages'),
    },
    {
      title: 'Profile & Settings',
      subtitle: 'Manage your account and preferences',
      icon: 'person.crop.circle.fill',
      color: colors.primary,
      onPress: () => router.push('/profile-new'),
    },
    
    // Assessment & Management
    {
      title: 'Quality Assessment',
      subtitle: 'AI-powered crop quality analysis',
      icon: 'checkmark.seal.fill',
      color: colors.success,
      onPress: () => router.push('/quality-assessment'),
    },
    {
      title: 'Financial Management',
      subtitle: 'Track income, expenses and reports',
      icon: 'dollarsign.circle.fill',
      color: colors.info,
      onPress: () => router.push('/financial-management'),
    },
    {
      title: 'Weather Advisory',
      subtitle: 'Weather forecasts and farming tips',
      icon: 'cloud.rain.fill',
      color: colors.accent,
      onPress: () => router.push('/weather-advisory'),
    },
    
    // Advanced Features
    {
      title: 'QR Code Manager',
      subtitle: 'Generate and scan product QR codes',
      icon: 'qrcode',
      color: colors.error,
      onPress: () => router.push('/qr-codes'),
    },
    {
      title: 'Blockchain Records',
      subtitle: 'View supply chain transparency',
      icon: 'link.circle.fill',
      color: '#8B5CF6',
      onPress: () => router.push('/blockchain'),
    },
    {
      title: 'Community Hub',
      subtitle: 'Connect with other farmers',
      icon: 'person.3.fill',
      color: '#06B6D4',
      onPress: () => router.push('/community-hub'),
    },
    {
      title: 'Help & Support',
      subtitle: 'Get help and contact support',
      icon: 'questionmark.circle.fill',
      color: '#EF4444',
      onPress: () => Alert.alert('Help', 'Help center coming soon!'),
    },
  ];

  const renderMoreOption = (option: MoreOption, index: number) => (
    <TouchableOpacity
      key={index}
      style={[styles.optionCard, { backgroundColor: colors.cardBackground }]}
      onPress={option.onPress}
      activeOpacity={0.8}
    >
      <View style={styles.optionContent}>
        <View style={[styles.optionIcon, { backgroundColor: `${option.color}15` }]}>
          <IconSymbol
            name={option.icon as any}
            size={24}
            color={option.color}
          />
        </View>
        <View style={styles.optionText}>
          <AppText variant="body1" weight="semibold" color="text">
            {option.title}
          </AppText>
          {option.subtitle && (
            <AppText variant="caption" color="textSecondary">
              {option.subtitle}
            </AppText>
          )}
        </View>
        <IconSymbol
          name="chevron.right"
          size={16}
          color={colors.tabIconDefault}
        />
      </View>
      {option.badge && (
        <View style={[styles.badge, { backgroundColor: colors.error }]}>
          <AppText variant="caption" style={{ color: 'white', fontSize: 10 }}>
            {option.badge}
          </AppText>
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <AppText variant="h2" weight="bold" color="text">
          More
        </AppText>
        <AppText variant="body2" color="textSecondary">
          Additional features and settings
        </AppText>
      </View>

      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.optionsList}>
          {moreOptions.map((option, index) => renderMoreOption(option, index))}
        </View>

        {/* App Information */}
        <Card style={styles.infoCard} shadow>
          <View style={styles.infoContent}>
            <View style={[styles.appIcon, { backgroundColor: colors.success }]}>
              <IconSymbol name="leaf.fill" size={24} color="white" />
            </View>
            <View style={styles.appInfo}>
              <AppText variant="body1" weight="semibold" color="text">
                Krishi Sakhi
              </AppText>
              <AppText variant="caption" color="textSecondary">
                Version 1.0.0 • Smart Farming Assistant
              </AppText>
            </View>
          </View>
        </Card>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
  },
  optionsList: {
    gap: Spacing.xs,
  },
  optionCard: {
    borderRadius: 16,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
    position: 'relative',
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  optionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionText: {
    flex: 1,
  },
  badge: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    paddingHorizontal: Spacing.xs,
    paddingVertical: 2,
    borderRadius: 8,
    minWidth: 20,
    alignItems: 'center',
  },
  infoCard: {
    marginTop: Spacing.lg,
    padding: Spacing.lg,
  },
  infoContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  appIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  appInfo: {
    flex: 1,
  },
  bottomSpacing: {
    height: Spacing.xl,
  },
});
