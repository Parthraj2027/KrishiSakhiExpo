import { IconSymbol } from '@/components/ui/IconSymbol';
import React, { useState } from 'react';
import {
    Alert,
    RefreshControl,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Card from '@/components/ui/Card';
import AppText from '@/components/ui/Text';
import { Colors } from '@/constants/Colors';
import { Spacing } from '@/constants/Design';
import { useColorScheme } from '@/hooks/useColorScheme';

interface Scheme {
  id: string;
  name: string;
  category: string;
  description: string;
  benefits: string[];
  applicationStatus: string;
}

export default function GovernmentSchemesScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const [refreshing, setRefreshing] = useState(false);

  const schemes: Scheme[] = [
    {
      id: '1',
      name: 'KALIA Scheme',
      category: 'subsidy',
      description: 'Financial assistance to farmers for cultivation and livelihood',
      benefits: ['₹25,000 financial assistance', 'Life insurance coverage', 'Crop loan support'],
      applicationStatus: 'not_applied',
    },
    {
      id: '2',
      name: 'PM-KISAN',
      category: 'subsidy',
      description: 'Income support to farmer families',
      benefits: ['₹6,000 per year', 'Direct benefit transfer', 'No paperwork required'],
      applicationStatus: 'applied',
    },
    {
      id: '3',
      name: 'Crop Insurance',
      category: 'insurance',
      description: 'Protection against crop loss due to natural calamities',
      benefits: ['Comprehensive coverage', 'Quick claim settlement', 'Low premium rates'],
      applicationStatus: 'approved',
    },
  ];

  const onRefresh = async () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const getCategoryColor = (category: string) => {
    const colorMap = {
      subsidy: '#4CAF50',
      insurance: '#2196F3',
      loan: '#FF9800',
      welfare: '#9C27B0'
    };
    return colorMap[category as keyof typeof colorMap] || '#666';
  };

  const getStatusColor = (status: string) => {
    const colorMap = {
      not_applied: '#666',
      applied: '#FF9800',
      approved: '#4CAF50',
      rejected: '#F44336'
    };
    return colorMap[status as keyof typeof colorMap] || '#666';
  };

  const SchemeCard = ({ scheme }: { scheme: Scheme }) => (
    <Card style={styles.schemeCard} shadow>
      <View style={styles.schemeHeader}>
        <View style={styles.schemeInfo}>
          <View style={styles.titleRow}>
            <View style={[styles.categoryIcon, { backgroundColor: getCategoryColor(scheme.category) + '20' }]}>
              <IconSymbol name="doc.text.fill" size={16} color={getCategoryColor(scheme.category)} />
            </View>
            <View style={styles.titleContainer}>
              <AppText variant="body1" weight="semibold">{scheme.name}</AppText>
              <AppText variant="caption" color="textSecondary">{scheme.category}</AppText>
            </View>
          </View>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(scheme.applicationStatus) }]}>
          <AppText variant="caption" style={{ color: 'white', fontSize: 10 }}>
            {scheme.applicationStatus.replace('_', ' ').toUpperCase()}
          </AppText>
        </View>
      </View>

      <AppText variant="body2" color="textSecondary" numberOfLines={2} style={styles.description}>
        {scheme.description}
      </AppText>

      <View style={styles.benefits}>
        <AppText variant="caption" weight="medium" color="textSecondary" style={styles.benefitsTitle}>
          Key Benefits:
        </AppText>
        {scheme.benefits.slice(0, 2).map((benefit, index) => (
          <View key={index} style={styles.benefitItem}>
            <IconSymbol name="checkmark.circle.fill" size={12} color="#4CAF50" />
            <AppText variant="caption" color="textSecondary" style={styles.benefitText}>
              {benefit}
            </AppText>
          </View>
        ))}
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => Alert.alert('Details', `More information about ${scheme.name}`)}
        >
          <IconSymbol name="info.circle" size={16} color="#2196F3" />
          <AppText variant="caption" color="primary">Details</AppText>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionButton}>
          <IconSymbol name="phone.fill" size={16} color="#4CAF50" />
          <AppText variant="caption" color="success">Call</AppText>
        </TouchableOpacity>
        
        {scheme.applicationStatus === 'not_applied' && (
          <TouchableOpacity style={styles.applyButton}>
            <AppText variant="caption" weight="medium" style={{ color: 'white' }}>Apply</AppText>
          </TouchableOpacity>
        )}
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <AppText variant="h2" weight="bold">Government Schemes</AppText>
        <AppText variant="body2" color="textSecondary">
          Explore government schemes and benefits
        </AppText>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.statsContainer}>
        <Card style={styles.statCard} shadow>
          <IconSymbol name="doc.text.fill" size={24} color="#4CAF50" />
          <AppText variant="h3" weight="bold">{schemes.length}</AppText>
          <AppText variant="caption" color="textSecondary">Schemes</AppText>
        </Card>
        <Card style={styles.statCard} shadow>
          <IconSymbol name="checkmark.circle" size={24} color="#2196F3" />
          <AppText variant="h3" weight="bold">
            {schemes.filter(s => s.applicationStatus === 'applied' || s.applicationStatus === 'approved').length}
          </AppText>
          <AppText variant="caption" color="textSecondary">Applied</AppText>
        </Card>
      </ScrollView>

      <ScrollView
        style={styles.schemesList}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {schemes.map(scheme => <SchemeCard key={scheme.id} scheme={scheme} />)}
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
  statsContainer: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  statCard: {
    width: 120,
    height: 80,
    marginRight: Spacing.md,
    padding: Spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  schemesList: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  schemeCard: {
    marginBottom: Spacing.md,
    padding: Spacing.lg,
  },
  schemeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  schemeInfo: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.sm,
  },
  titleContainer: {
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs / 2,
    borderRadius: 12,
  },
  description: {
    marginBottom: Spacing.md,
  },
  benefits: {
    marginBottom: Spacing.md,
  },
  benefitsTitle: {
    marginBottom: Spacing.xs,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xs / 2,
  },
  benefitText: {
    marginLeft: Spacing.xs,
    flex: 1,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs / 2,
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.sm,
  },
  applyButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.md,
    borderRadius: 16,
    marginLeft: 'auto',
  },
});