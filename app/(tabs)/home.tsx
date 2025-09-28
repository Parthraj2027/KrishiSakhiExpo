import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    Dimensions,
    RefreshControl,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Card from '@/components/ui/Card';
import { IconSymbol } from '@/components/ui/IconSymbol';
import AppText from '@/components/ui/Text';
import { Colors } from '@/constants/Colors';
import { Spacing } from '@/constants/Design';
import { useColorScheme } from '@/hooks/useColorScheme';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const [refreshing, setRefreshing] = useState(false);
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 17) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {/* Welcome Section */}
        <View style={styles.welcomeSection}>
          <View style={styles.welcomeContent}>
            <AppText variant="h2" weight="bold" color="text">
              {greeting}! 🌱
            </AppText>
            <AppText variant="body1" color="textSecondary">
              Ready to grow your farm today?
            </AppText>
          </View>
        </View>

        {/* Farm Overview Section */}
        <View style={styles.section}>
          <AppText variant="h4" weight="semibold" color="text" style={styles.sectionTitle}>
            Farm Overview
          </AppText>
          
          {/* Clean Layout with proper farm stats */}
          <View style={styles.farmOverviewCard}>
            <View style={styles.overviewGrid}>
              <View style={styles.overviewItem}>
                <View style={[styles.overviewIcon, { backgroundColor: `${colors.success}20` }]}>
                  <IconSymbol name="storefront.fill" size={28} color={colors.success} />
                </View>
                <AppText variant="caption" color="textSecondary">Products</AppText>
                <AppText variant="h3" weight="bold" color="text">12</AppText>
              </View>
              
              <View style={styles.overviewItem}>
                <View style={[styles.overviewIcon, { backgroundColor: `${colors.info}20` }]}>
                  <IconSymbol name="indianrupeesign.circle.fill" size={28} color={colors.info} />
                </View>
                <AppText variant="caption" color="textSecondary">Revenue</AppText>
                <AppText variant="h3" weight="bold" color="text">₹15,430</AppText>
              </View>
              
              <View style={styles.overviewItem}>
                <View style={[styles.overviewIcon, { backgroundColor: `${colors.warning}20` }]}>
                  <IconSymbol name="doc.text.fill" size={28} color={colors.warning} />
                </View>
                <AppText variant="caption" color="textSecondary">Schemes</AppText>
                <AppText variant="h3" weight="bold" color="text">3</AppText>
              </View>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <AppText variant="h4" weight="semibold" color="text" style={styles.sectionTitle}>
            Quick Actions
          </AppText>
          <View style={styles.quickActionsGrid}>
            <TouchableOpacity
              style={[styles.quickActionCard, { backgroundColor: colors.cardBackground }]}
              onPress={() => router.push('/marketplace-new')}
              activeOpacity={0.8}
            >
              <View style={[styles.quickActionIcon, { backgroundColor: `${colors.success}20` }]}>
                <IconSymbol name="plus.circle.fill" size={28} color={colors.success} />
              </View>
              <AppText variant="body2" weight="semibold" color="text">Add Product</AppText>
              <AppText variant="caption" color="textSecondary">List new items</AppText>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.quickActionCard, { backgroundColor: colors.cardBackground }]}
              onPress={() => router.push('/quality-assessment')}
              activeOpacity={0.8}
            >
              <View style={[styles.quickActionIcon, { backgroundColor: `${colors.info}20` }]}>
                <IconSymbol name="checkmark.seal.fill" size={28} color={colors.info} />
              </View>
              <AppText variant="body2" weight="semibold" color="text">Quality Check</AppText>
              <AppText variant="caption" color="textSecondary">AI assessment</AppText>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.quickActionCard, { backgroundColor: colors.cardBackground }]}
              onPress={() => router.push('/qr-codes')}
              activeOpacity={0.8}
            >
              <View style={[styles.quickActionIcon, { backgroundColor: `${colors.warning}20` }]}>
                <IconSymbol name="qrcode" size={28} color={colors.warning} />
              </View>
              <AppText variant="body2" weight="semibold" color="text">Scan QR</AppText>
              <AppText variant="caption" color="textSecondary">Product codes</AppText>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.quickActionCard, { backgroundColor: colors.cardBackground }]}
              onPress={() => router.push('/government-schemes')}
              activeOpacity={0.8}
            >
              <View style={[styles.quickActionIcon, { backgroundColor: `${colors.error}20` }]}>
                <IconSymbol name="doc.text.fill" size={32} color={colors.error} />
              </View>
              <AppText variant="body2" weight="semibold" color="text">Schemes</AppText>
              <AppText variant="caption" color="textSecondary">Government aid</AppText>
            </TouchableOpacity>
          </View>
        </View>

        {/* Weather Summary - Simplified */}
        <Card style={styles.weatherCard} shadow>
          <View style={styles.weatherContent}>
            <View style={styles.weatherLeft}>
              <AppText variant="h1" weight="bold" color="text">28°C</AppText>
              <AppText variant="body2" color="textSecondary">Partly Cloudy</AppText>
              <AppText variant="caption" color="textSecondary">Khordha, Odisha</AppText>
            </View>
            <View style={[styles.weatherIcon, { backgroundColor: `${colors.accent}20` }]}>
              <IconSymbol name="cloud.sun.fill" size={48} color={colors.accent} />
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
  scrollView: {
    flex: 1,
  },
  welcomeSection: {
    padding: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  welcomeContent: {
    gap: Spacing.xs,
  },
  section: {
    padding: Spacing.lg,
    paddingTop: 0,
  },
  sectionTitle: {
    marginBottom: Spacing.md,
  },
  farmOverviewCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
  },
  overviewGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  overviewItem: {
    alignItems: 'center',
    flex: 1,
  },
  overviewIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  quickActionCard: {
    width: (width - Spacing.lg * 2 - Spacing.md) / 2,
    borderRadius: 16,
    padding: Spacing.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
    minHeight: 120,
  },
  quickActionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  weatherCard: {
    margin: Spacing.lg,
    marginTop: 0,
    padding: Spacing.lg,
  },
  weatherContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  weatherLeft: {
    flex: 1,
  },
  weatherIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomSpacing: {
    height: Spacing.xl,
  },
});