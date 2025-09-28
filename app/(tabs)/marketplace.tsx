import { router } from 'expo-router';
import React, { useState } from 'react';
import {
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

// Typography and Shadows fallbacks
const Typography = {
  fontSize: {
    xs: 10,
    sm: 12,
    md: 14,
    lg: 16,
    xl: 20,
  },
  fontWeight: {
    normal: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
};

const Shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
};

interface Product {
  id: string;
  name: string;
  price: string;
  location: string;
  seller: string;
  image: string;
  category: string;
}

export default function MarketplaceScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const [refreshing, setRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState('browse');

  const products: Product[] = [
    {
      id: '1',
      name: 'Fresh Tomatoes',
      price: '₹40/kg',
      location: 'Bhubaneswar',
      seller: 'Ramesh Kumar',
      image: '🍅',
      category: 'Vegetables',
    },
    {
      id: '2',
      name: 'Organic Rice',
      price: '₹60/kg',
      location: 'Cuttack',
      seller: 'Priya Devi',
      image: '🌾',
      category: 'Grains',
    },
    {
      id: '3',
      name: 'Fresh Milk',
      price: '₹55/L',
      location: 'Khordha',
      seller: 'Suresh Patel',
      image: '🥛',
      category: 'Dairy',
    },
  ];

  const onRefresh = async () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const ProductCard = ({ product }: { product: Product }) => (
    <Card style={styles.productCard} shadow>
      <View style={styles.productHeader}>
        <View style={styles.productImage}>
          <AppText variant="h2">{product.image}</AppText>
        </View>
        <View style={styles.productInfo}>
          <AppText variant="body1" weight="semibold">{product.name}</AppText>
          <AppText variant="caption" color="textSecondary">{product.category}</AppText>
          <AppText variant="h4" weight="bold" color="success">{product.price}</AppText>
        </View>
      </View>
      
      <View style={styles.productDetails}>
        <View style={styles.locationInfo}>
          <IconSymbol name="location.fill" size={16} color={colors.tabIconDefault} />
          <AppText variant="caption" color="textSecondary">{product.location}</AppText>
        </View>
        <View style={styles.sellerInfo}>
          <IconSymbol name="person.fill" size={16} color={colors.tabIconDefault} />
          <AppText variant="caption" color="textSecondary">{product.seller}</AppText>
        </View>
      </View>

      <View style={styles.productActions}>
        <TouchableOpacity style={styles.contactButton}>
          <IconSymbol name="phone.fill" size={16} color="white" />
          <AppText variant="caption" weight="medium" style={{ color: 'white' }}>Contact</AppText>
        </TouchableOpacity>
        <TouchableOpacity style={styles.chatButton}>
          <IconSymbol name="message.fill" size={16} color={colors.primary} />
          <AppText variant="caption" weight="medium" color="primary">Message</AppText>
        </TouchableOpacity>
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <AppText variant="h2" weight="bold">Marketplace</AppText>
        <AppText variant="body2" color="textSecondary">
          Buy and sell fresh produce
        </AppText>
      </View>

      {/* Tab Switcher */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === 'browse' && { backgroundColor: colors.success },
          ]}
          onPress={() => setActiveTab('browse')}
        >
          <AppText
            variant="body2"
            weight="medium"
            color={activeTab === 'browse' ? 'text' : 'textSecondary'}
            style={{ color: activeTab === 'browse' ? 'white' : colors.textSecondary }}
          >
            Browse Products
          </AppText>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === 'my-listings' && { backgroundColor: colors.success },
          ]}
          onPress={() => setActiveTab('my-listings')}
        >
          <AppText
            variant="body2"
            weight="medium"
            color={activeTab === 'my-listings' ? 'text' : 'textSecondary'}
            style={{ color: activeTab === 'my-listings' ? 'white' : colors.textSecondary }}
          >
            My Listings
          </AppText>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={[styles.searchBar, { backgroundColor: colors.cardBackground }]}>
          <IconSymbol name="magnifyingglass" size={20} color={colors.tabIconDefault} />
          <AppText variant="body2" color="textSecondary" style={styles.searchPlaceholder}>
            Search products, location, seller...
          </AppText>
        </View>
        <TouchableOpacity style={[styles.filterButton, { backgroundColor: colors.success }]}>
          <IconSymbol name="line.3.horizontal.decrease" size={20} color="white" />
        </TouchableOpacity>
      </View>

      {/* Products List */}
      <ScrollView
        style={styles.productsList}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {products.map(product => <ProductCard key={product.id} product={product} />)}
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity
        style={[styles.fab, { backgroundColor: colors.success }]}
        onPress={() => router.push('/marketplace-new')}
      >
        <IconSymbol name="plus" size={24} color="white" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.bold,
  },
  headerActions: {
    flexDirection: 'row',
    gap: Spacing.md,
    position: 'relative',
  },
  inquiryBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#EF4444',
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inquiryBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  scrollView: { flex: 1 },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
    gap: Spacing.sm,
    ...Shadows.sm,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: 12,
    borderWidth: 1,
    gap: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: Typography.fontSize.md,
  },
  searchPlaceholder: {
    flex: 1,
  },
  filterButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filtersContainer: {
    marginTop: Spacing.md,
  },
  filterTabs: {
    flexDirection: 'row',
    gap: Spacing.sm,
    paddingVertical: Spacing.sm,
  },
  filterTab: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: 20,
    borderWidth: 1,
  },
  filterTabText: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.medium,
  },
  sortContainer: {
    marginTop: Spacing.md,
  },
  sortLabel: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.medium,
    marginBottom: Spacing.sm,
  },
  sortOptions: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  sortOption: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: 16,
    borderWidth: 1,
  },
  sortOptionText: {
    fontSize: Typography.fontSize.sm,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: Spacing.lg,
    margin: Spacing.lg,
    borderRadius: 12,
    ...Shadows.sm,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.bold,
  },
  statLabel: {
    fontSize: Typography.fontSize.sm,
    marginTop: Spacing.xs,
  },
  listingsContainer: {
    paddingHorizontal: Spacing.lg,
  },
  listingCard: {
    padding: Spacing.lg,
    borderRadius: 12,
    marginBottom: Spacing.md,
    ...Shadows.md,
  },
  listingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  listingInfo: {
    flex: 1,
  },
  cropTitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semibold,
    marginBottom: Spacing.xs,
  },
  farmerName: {
    fontSize: Typography.fontSize.sm,
    marginBottom: Spacing.xs,
  },
  locationText: {
    fontSize: Typography.fontSize.sm,
  },
  listingStatus: {
    alignItems: 'flex-end',
    gap: Spacing.xs,
  },
  gradeTag: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: 6,
  },
  gradeText: {
    color: '#FFFFFF',
    fontSize: Typography.fontSize.xs,
    fontWeight: Typography.fontWeight.semibold,
  },
  organicTag: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: 6,
  },
  organicText: {
    color: '#FFFFFF',
    fontSize: Typography.fontSize.xs,
    fontWeight: Typography.fontWeight.semibold,
  },
  listingDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  quantityPrice: {
    alignItems: 'flex-start',
  },
  quantity: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.medium,
  },
  price: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.bold,
    marginTop: Spacing.xs,
  },
  listingMeta: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  metaText: {
    fontSize: Typography.fontSize.xs,
  },
  description: {
    fontSize: Typography.fontSize.sm,
    lineHeight: 20,
  },
  modal: {
    flex: 1,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
  },
  modalTitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semibold,
  },
  modalContent: {
    flex: 1,
    padding: Spacing.lg,
  },
  inquiryCard: {
    padding: Spacing.lg,
    borderRadius: 12,
    marginBottom: Spacing.md,
    ...Shadows.sm,
  },
  inquiryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  buyerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    flex: 1,
  },
  buyerName: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.semibold,
  },
  buyerTypeTag: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: 6,
  },
  buyerTypeText: {
    fontSize: Typography.fontSize.xs,
    fontWeight: Typography.fontWeight.medium,
  },
  statusTag: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: 6,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: Typography.fontSize.xs,
    fontWeight: Typography.fontWeight.semibold,
  },
  inquiryDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  inquiryQuantity: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.medium,
  },
  inquiryPrice: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.bold,
  },
  inquiryMessage: {
    fontSize: Typography.fontSize.sm,
    fontStyle: 'italic',
    marginBottom: Spacing.md,
    lineHeight: 20,
  },
  inquiryActions: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  inquiryButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.sm,
    borderRadius: 8,
    gap: Spacing.xs,
  },
  inquiryButtonText: {
    color: '#FFFFFF',
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.medium,
  },
  tabContainer: {
    flexDirection: 'row',
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
    borderRadius: 8,
  },
  productsList: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  productCard: {
    marginBottom: Spacing.md,
    padding: Spacing.lg,
  },
  productHeader: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
  },
  productImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  productInfo: {
    flex: 1,
    gap: 2,
  },
  productDetails: {
    gap: Spacing.xs,
    marginBottom: Spacing.md,
  },
  locationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  sellerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  productActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  contactButton: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#4CAF50',
    paddingVertical: Spacing.sm,
    borderRadius: 8,
    gap: Spacing.xs,
  },
  chatButton: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#4CAF50',
    paddingVertical: Spacing.sm,
    borderRadius: 8,
    gap: Spacing.xs,
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
  },
});
