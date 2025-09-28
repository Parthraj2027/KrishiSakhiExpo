import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    Dimensions,
    Modal,
    RefreshControl,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Card from '../../components/ui/Card';
import AppText from '../../components/ui/Text';

const { width } = Dimensions.get('window');

interface BlockchainTransaction {
  id: string;
  transactionHash: string;
  blockNumber: number;
  timestamp: string;
  type: 'production' | 'processing' | 'packaging' | 'distribution' | 'retail' | 'quality_check';
  description: string;
  stakeholder: string;
  status: 'pending' | 'confirmed' | 'failed';
}

interface SupplyChainProduct {
  id: string;
  name: string;
  batchId: string;
  farmer: string;
  location: string;
  status: 'harvested' | 'processed' | 'packaged' | 'in_transit' | 'delivered' | 'sold';
  qualityScore: number;
  organic: boolean;
  totalTransactions: number;
  verified: boolean;
  timeline: BlockchainTransaction[];
}

export default function BlockchainScreen() {
  const [products, setProducts] = useState<SupplyChainProduct[]>([
    {
      id: 'prod_001',
      name: 'Organic Basmati Rice',
      batchId: 'BCH-2024-001',
      farmer: 'Rajesh Kumar',
      location: 'Cuttack, Odisha',
      status: 'processed',
      qualityScore: 9.2,
      organic: true,
      totalTransactions: 8,
      verified: true,
      timeline: [
        {
          id: 'tx_001',
          transactionHash: '0x1a2b3c...567890',
          blockNumber: 12345678,
          timestamp: '2023-06-15T08:00:00Z',
          type: 'production',
          description: 'Seeds planted in organic certified field',
          stakeholder: 'Rajesh Kumar',
          status: 'confirmed',
        },
        {
          id: 'tx_002',
          transactionHash: '0x2b3c4d...678901',
          blockNumber: 12456789,
          timestamp: '2023-08-20T10:30:00Z',
          type: 'quality_check',
          description: 'Mid-season quality assessment - organic compliance verified',
          stakeholder: 'Dr. Priya Mohapatra',
          status: 'confirmed',
        },
        {
          id: 'tx_003',
          transactionHash: '0x3c4d5e...789012',
          blockNumber: 12567890,
          timestamp: '2023-11-20T16:45:00Z',
          type: 'production',
          description: 'Harvest completed - yield: 4.2 tons',
          stakeholder: 'Rajesh Kumar',
          status: 'confirmed',
        },
      ],
    },
    {
      id: 'prod_002',
      name: 'Fresh Tomatoes',
      batchId: 'BCH-2024-002',
      farmer: 'Sunita Devi',
      location: 'Kalahandi, Odisha',
      status: 'sold',
      qualityScore: 8.8,
      organic: true,
      totalTransactions: 5,
      verified: true,
      timeline: [
        {
          id: 'tx_005',
          transactionHash: '0x5e6f78...234567',
          blockNumber: 12689012,
          timestamp: '2023-12-01T07:30:00Z',
          type: 'production',
          description: 'Tomato seeds planted in greenhouse',
          stakeholder: 'Sunita Devi',
          status: 'confirmed',
        },
      ],
    },
  ]);
  const [selectedProduct, setSelectedProduct] = useState<SupplyChainProduct | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const getStatusColor = (status: SupplyChainProduct['status']): string => {
    const colors = {
      harvested: '#FF9800',
      processed: '#2196F3',
      packaged: '#9C27B0',
      in_transit: '#FF9800',
      delivered: '#4CAF50',
      sold: '#4CAF50',
    };
    return colors[status] || '#757575';
  };

  const getTransactionTypeIcon = (type: BlockchainTransaction['type']): string => {
    const icons = {
      production: 'leaf-outline',
      processing: 'construct-outline',
      packaging: 'cube-outline',
      distribution: 'car-outline',
      retail: 'storefront-outline',
      quality_check: 'checkmark-circle-outline',
    };
    return icons[type] || 'ellipse-outline';
  };

  const ProductCard = ({ product }: { product: SupplyChainProduct }) => (
    <Card style={styles.productCard} shadow>
      <View style={styles.productHeader}>
        <View style={styles.productInfo}>
          <AppText variant="h4" weight="semibold">{product.name}</AppText>
          <AppText variant="caption" color="textSecondary">Batch: {product.batchId}</AppText>
          <View style={styles.statusContainer}>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(product.status) }]}>
              <AppText variant="caption" style={{ color: 'white', fontSize: 10 }}>
                {product.status.replace('_', ' ').toUpperCase()}
              </AppText>
            </View>
            {product.verified && (
              <View style={styles.verifiedBadge}>
                <Ionicons name="shield-checkmark" size={12} color="#4CAF50" />
                <AppText variant="caption" color="success">Verified</AppText>
              </View>
            )}
          </View>
        </View>
        <View style={styles.blockchainInfo}>
          <Ionicons name="cube-outline" size={24} color="#4CAF50" />
          <AppText variant="caption" color="textSecondary">
            {product.totalTransactions} tx
          </AppText>
        </View>
      </View>

      <View style={styles.productDetails}>
        <View style={styles.detailRow}>
          <Ionicons name="location-outline" size={14} color="#666" />
          <AppText variant="caption" color="textSecondary">{product.location}</AppText>
        </View>
        <View style={styles.detailRow}>
          <Ionicons name="star" size={14} color="#FFD700" />
          <AppText variant="caption" color="textSecondary">{product.qualityScore}/10</AppText>
          {product.organic && (
            <>
              <Ionicons name="leaf" size={12} color="#4CAF50" />
              <AppText variant="caption" color="success">Organic</AppText>
            </>
          )}
        </View>
      </View>

      <TouchableOpacity
        style={styles.viewTimelineButton}
        onPress={() => {
          setSelectedProduct(product);
          setShowDetailsModal(true);
        }}
      >
        <AppText variant="caption" weight="medium" color="primary">View Blockchain Timeline</AppText>
        <Ionicons name="chevron-forward" size={16} color="#4CAF50" />
      </TouchableOpacity>
    </Card>
  );

  const TransactionItem = ({ transaction }: { transaction: BlockchainTransaction }) => (
    <Card style={styles.transactionCard}>
      <View style={styles.transactionHeader}>
        <View style={styles.transactionTypeContainer}>
          <Ionicons
            name={getTransactionTypeIcon(transaction.type) as any}
            size={16}
            color="#4CAF50"
          />
          <AppText variant="body2" weight="semibold">
            {transaction.type.replace('_', ' ').toUpperCase()}
          </AppText>
        </View>
        <View style={[
          styles.transactionStatus,
          { backgroundColor: transaction.status === 'confirmed' ? '#4CAF50' : '#FF9800' }
        ]}>
          <AppText variant="caption" style={{ color: 'white', fontSize: 9 }}>
            {transaction.status.toUpperCase()}
          </AppText>
        </View>
      </View>

      <AppText variant="body2" color="textSecondary" style={styles.transactionDescription}>
        {transaction.description}
      </AppText>

      <View style={styles.transactionMeta}>
        <AppText variant="caption" color="textSecondary">
          By: {transaction.stakeholder}
        </AppText>
        <AppText variant="caption" color="textSecondary">
          Block: #{transaction.blockNumber}
        </AppText>
        <AppText variant="caption" color="textSecondary">
          {new Date(transaction.timestamp).toLocaleDateString()}
        </AppText>
      </View>

      <View style={styles.hashContainer}>
        <AppText variant="caption" color="textSecondary">Tx Hash: </AppText>
        <AppText variant="caption" color="primary">{transaction.transactionHash}</AppText>
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <AppText variant="h2" weight="bold">Blockchain Supply Chain</AppText>
        <AppText variant="body2" color="textSecondary">
          Track products with immutable transparency
        </AppText>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.statsContainer}>
        <Card style={styles.statCard} shadow>
          <Ionicons name="cube-outline" size={24} color="#4CAF50" />
          <AppText variant="h3" weight="bold">{products.length}</AppText>
          <AppText variant="caption" color="textSecondary">Products</AppText>
        </Card>
        <Card style={styles.statCard} shadow>
          <Ionicons name="link-outline" size={24} color="#2196F3" />
          <AppText variant="h3" weight="bold">
            {products.reduce((sum, p) => sum + p.totalTransactions, 0)}
          </AppText>
          <AppText variant="caption" color="textSecondary">Transactions</AppText>
        </Card>
        <Card style={styles.statCard} shadow>
          <Ionicons name="shield-checkmark-outline" size={24} color="#00BCD4" />
          <AppText variant="h3" weight="bold">
            {products.filter(p => p.verified).length}
          </AppText>
          <AppText variant="caption" color="textSecondary">Verified</AppText>
        </Card>
      </ScrollView>

      <ScrollView
        style={styles.productsList}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {products.map(product => <ProductCard key={product.id} product={product} />)}
      </ScrollView>

      <Modal visible={showDetailsModal} animationType="slide" presentationStyle="pageSheet">
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowDetailsModal(false)}>
              <AppText variant="body1" color="primary">Close</AppText>
            </TouchableOpacity>
            <AppText variant="h4" weight="semibold">Blockchain Timeline</AppText>
            <View style={{ width: 40 }} />
          </View>

          {selectedProduct && (
            <ScrollView style={styles.modalContent}>
              <Card style={styles.productSummaryCard} shadow>
                <AppText variant="h4" weight="semibold">{selectedProduct.name}</AppText>
                <AppText variant="body2" color="textSecondary">Batch: {selectedProduct.batchId}</AppText>
                <AppText variant="body2" color="textSecondary">Farmer: {selectedProduct.farmer}</AppText>
                <AppText variant="body2" color="textSecondary">Location: {selectedProduct.location}</AppText>
              </Card>

              <View style={styles.timelineContainer}>
                <AppText variant="h4" weight="semibold" style={styles.timelineTitle}>
                  Transaction Timeline
                </AppText>
                {selectedProduct.timeline
                  .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
                  .map(transaction => (
                    <TransactionItem key={transaction.id} transaction={transaction} />
                  ))}
              </View>
            </ScrollView>
          )}
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  header: { padding: 20, paddingBottom: 16 },
  statsContainer: { paddingHorizontal: 20, marginBottom: 16 },
  statCard: { width: 120, padding: 16, marginRight: 12, alignItems: 'center' },
  productsList: { flex: 1, paddingHorizontal: 20 },
  productCard: { padding: 16, marginBottom: 12 },
  productHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  productInfo: { flex: 1 },
  statusContainer: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 },
  statusBadge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  verifiedBadge: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  blockchainInfo: { alignItems: 'center', gap: 4 },
  productDetails: { marginBottom: 12, gap: 4 },
  detailRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  viewTimelineButton: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 8, borderTopWidth: 1, borderTopColor: '#f0f0f0' },
  modalContainer: { flex: 1, backgroundColor: '#f8f9fa' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, backgroundColor: 'white', borderBottomWidth: 1, borderBottomColor: '#e0e0e0' },
  modalContent: { flex: 1, padding: 20 },
  productSummaryCard: { padding: 16, marginBottom: 20 },
  timelineContainer: { marginBottom: 20 },
  timelineTitle: { marginBottom: 16 },
  transactionCard: { padding: 12, marginBottom: 12 },
  transactionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  transactionTypeContainer: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  transactionStatus: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  transactionDescription: { marginBottom: 8, lineHeight: 18 },
  transactionMeta: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  hashContainer: { flexDirection: 'row', alignItems: 'center' },
});