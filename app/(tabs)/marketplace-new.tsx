/**
 * Enhanced Marketplace & Product Registration Screen
 * Features: Product registration, batch creation, inventory tracking
 */

import AppButton from '@/components/ui/AppButton';
import Card from '@/components/ui/Card';
import { IconSymbol } from '@/components/ui/IconSymbol';
import Input from '@/components/ui/Input';
import AppText from '@/components/ui/Text';
import { Colors } from '@/constants/Colors';
import { BorderRadius, Spacing } from '@/constants/Design';
import { useColorScheme } from '@/hooks/useColorScheme';
import React, { useState } from 'react';
import {
    Alert,
    Dimensions,
    Modal,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';

const { width } = Dimensions.get('window');

interface Product {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  pricePerUnit: number;
  batchNumber: string;
  harvestDate: string;
  status: 'available' | 'sold' | 'reserved';
  qualityGrade: 'Premium' | 'Grade-A' | 'Grade-B' | 'Grade-C';
  isOrganic: boolean;
}

export default function MarketplaceScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  
  const [activeTab, setActiveTab] = useState<'browse' | 'my-products'>('browse');
  const [products, setProducts] = useState<Product[]>([
    {
      id: '1',
      name: 'Organic Basmati Rice',
      category: 'grains',
      quantity: 500,
      unit: 'kg',
      pricePerUnit: 120,
      batchNumber: 'BR001',
      harvestDate: '2024-01-15',
      status: 'available',
      qualityGrade: 'Premium',
      isOrganic: true,
    }
  ]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    category: 'grains',
    quantity: '',
    unit: 'kg',
    pricePerUnit: '',
    harvestDate: '',
    isOrganic: false,
  });

  const categories = [
    { value: 'grains', label: 'Grains', icon: 'leaf' },
    { value: 'vegetables', label: 'Vegetables', icon: 'carrot' },
    { value: 'fruits', label: 'Fruits', icon: 'apple' },
  ];

  const units = ['kg', 'grams', 'tonnes', 'liters', 'pieces', 'quintal'];

  const generateBatchNumber = () => {
    const prefix = formData.name.substring(0, 2).toUpperCase();
    const timestamp = Date.now().toString().slice(-6);
    return `${prefix}${timestamp}`;
  };

  const handleSubmitProduct = async () => {
    if (!formData.name || !formData.quantity || !formData.pricePerUnit) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    const newProduct: Product = {
      id: Date.now().toString(),
      name: formData.name,
      category: formData.category,
      quantity: parseInt(formData.quantity),
      unit: formData.unit,
      pricePerUnit: parseFloat(formData.pricePerUnit),
      batchNumber: generateBatchNumber(),
      harvestDate: formData.harvestDate || new Date().toISOString().split('T')[0],
      status: 'available',
      qualityGrade: 'Grade-A',
      isOrganic: formData.isOrganic,
    };

    setProducts(prev => [newProduct, ...prev]);
    
    // Reset form
    setFormData({
      name: '',
      category: 'grains',
      quantity: '',
      unit: 'kg',
      pricePerUnit: '',
      harvestDate: '',
      isOrganic: false,
    });

    setShowAddModal(false);
    Alert.alert('Success', 'Product registered successfully!');
  };

  const renderTabBar = () => (
    <Card style={{ marginBottom: Spacing.lg }}>
      <View style={styles.tabBar}>
        {[
          { key: 'browse', label: 'Browse', icon: 'storefront' },
          { key: 'my-products', label: 'My Products', icon: 'cube.box' },
        ].map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={[
              styles.tabItem,
              {
                backgroundColor: activeTab === tab.key ? colors.primary : 'transparent',
              }
            ]}
            onPress={() => setActiveTab(tab.key as any)}
          >
            <IconSymbol 
              name={tab.icon as any} 
              size={20} 
              color={activeTab === tab.key ? 'white' : colors.icon} 
            />
            <AppText 
              variant="body2" 
              style={{
                color: activeTab === tab.key ? 'white' : colors.text,
                marginTop: 4,
              }}
            >
              {tab.label}
            </AppText>
          </TouchableOpacity>
        ))}
      </View>
    </Card>
  );

  const renderProductCard = (product: Product) => (
    <Card key={product.id} style={{ marginBottom: Spacing.md }}>
      <View style={styles.productCard}>
        <View style={styles.productHeader}>
          <View style={styles.productInfo}>
            <AppText variant="h4" weight="semibold">
              {product.name}
            </AppText>
            <AppText variant="body2" color="textSecondary">
              {product.category} • Batch #{product.batchNumber}
            </AppText>
            
            <View style={styles.productMeta}>
              <View style={styles.productMetaItem}>
                <AppText variant="h4" weight="bold" color="success">
                  ₹{product.pricePerUnit}
                </AppText>
                <AppText variant="caption" color="textSecondary">
                  per {product.unit}
                </AppText>
              </View>
              
              <View style={styles.productMetaItem}>
                <AppText variant="body2" weight="semibold">
                  {product.quantity} {product.unit}
                </AppText>
                <AppText variant="caption" color="textSecondary">
                  available
                </AppText>
              </View>
            </View>
          </View>
        </View>
        
        <View style={styles.productFooter}>
          <View style={styles.productBadges}>
            <View style={[styles.gradeBadge, { backgroundColor: colors.success }]}>
              <AppText variant="caption" style={{ color: 'white' }}>
                {product.qualityGrade}
              </AppText>
            </View>
            
            {product.isOrganic && (
              <View style={[styles.organicBadge, { backgroundColor: colors.info }]}>
                <AppText variant="caption" style={{ color: 'white' }}>
                  Organic
                </AppText>
              </View>
            )}
          </View>
          
          <AppButton
            title={activeTab === 'my-products' ? 'Edit' : 'Contact'}
            variant={activeTab === 'my-products' ? 'outline' : 'primary'}
            size="sm"
            onPress={() => Alert.alert('Info', 'Feature coming soon!')}
          />
        </View>
      </View>
    </Card>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <Card style={styles.headerCard}>
          <AppText variant="h2" weight="bold" align="center">
            Marketplace 🛒
          </AppText>
          <AppText variant="body1" color="textSecondary" align="center">
            Connect with buyers and manage your products
          </AppText>
        </Card>
        
        {/* Tab Bar */}
        {renderTabBar()}
        
        {/* Add Product Button */}
        {activeTab === 'my-products' && (
          <AppButton
            title="+ Register New Product"
            onPress={() => setShowAddModal(true)}
            style={{ marginBottom: Spacing.lg }}
          />
        )}
        
        {/* Products List */}
        {products.map(renderProductCard)}
      </ScrollView>
      
      {/* Add Product Modal */}
      <Modal
        visible={showAddModal}
        animationType="slide"
        onRequestClose={() => setShowAddModal(false)}
      >
        <View style={[styles.modalContainer, { backgroundColor: colors.background }]}>
          <View style={styles.modalHeader}>
            <AppText variant="h3" weight="bold">
              Register Product
            </AppText>
            <TouchableOpacity onPress={() => setShowAddModal(false)}>
              <IconSymbol name="xmark" size={24} color={colors.icon} />
            </TouchableOpacity>
          </View>
          
          <ScrollView style={styles.modalContent}>
            <Input
              label="Product Name *"
              value={formData.name}
              onChangeText={(text) => setFormData(prev => ({ ...prev, name: text }))}
              placeholder="Enter product name"
            />
            
            <AppText variant="body1" weight="semibold" style={{ marginBottom: Spacing.sm }}>
              Category *
            </AppText>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.categorySelector}>
                {categories.map((category) => (
                  <TouchableOpacity
                    key={category.value}
                    style={[
                      styles.categoryOption,
                      {
                        backgroundColor: formData.category === category.value ? colors.primary : colors.cardBackground,
                        borderColor: colors.cardBorder,
                      }
                    ]}
                    onPress={() => setFormData(prev => ({ ...prev, category: category.value }))}
                  >
                    <IconSymbol 
                      name={category.icon as any} 
                      size={20} 
                      color={formData.category === category.value ? 'white' : colors.icon} 
                    />
                    <AppText 
                      variant="body2" 
                      style={{
                        color: formData.category === category.value ? 'white' : colors.text,
                        marginLeft: 8,
                      }}
                    >
                      {category.label}
                    </AppText>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
            
            <View style={styles.formRow}>
              <Input
                label="Quantity *"
                value={formData.quantity}
                onChangeText={(text) => setFormData(prev => ({ ...prev, quantity: text }))}
                placeholder="Amount"
                keyboardType="numeric"
                style={{ flex: 1, marginRight: Spacing.sm }}
              />
              
              <View style={{ flex: 1, marginLeft: Spacing.sm }}>
                <AppText variant="body1" weight="semibold" style={{ marginBottom: Spacing.sm }}>
                  Unit *
                </AppText>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  <View style={styles.unitSelector}>
                    {units.map((unit) => (
                      <TouchableOpacity
                        key={unit}
                        style={[
                          styles.unitOption,
                          {
                            backgroundColor: formData.unit === unit ? colors.primary : colors.cardBackground,
                            borderColor: colors.cardBorder,
                          }
                        ]}
                        onPress={() => setFormData(prev => ({ ...prev, unit }))}
                      >
                        <AppText 
                          variant="caption" 
                          style={{
                            color: formData.unit === unit ? 'white' : colors.text,
                          }}
                        >
                          {unit}
                        </AppText>
                      </TouchableOpacity>
                    ))}
                  </View>
                </ScrollView>
              </View>
            </View>
            
            <Input
              label="Price per Unit *"
              value={formData.pricePerUnit}
              onChangeText={(text) => setFormData(prev => ({ ...prev, pricePerUnit: text }))}
              placeholder="Enter price in ₹"
              keyboardType="decimal-pad"
            />
            
            <Input
              label="Harvest Date"
              value={formData.harvestDate}
              onChangeText={(text) => setFormData(prev => ({ ...prev, harvestDate: text }))}
              placeholder="YYYY-MM-DD"
            />
            
            <View style={styles.switchRow}>
              <AppText variant="body1">Organic Product</AppText>
              <TouchableOpacity
                style={[
                  styles.switch,
                  { backgroundColor: formData.isOrganic ? colors.success : colors.tabIconDefault }
                ]}
                onPress={() => setFormData(prev => ({ ...prev, isOrganic: !prev.isOrganic }))}
              >
                <View style={[
                  styles.switchThumb,
                  { transform: [{ translateX: formData.isOrganic ? 20 : 2 }] }
                ]} />
              </TouchableOpacity>
            </View>
            
            <View style={styles.modalActions}>
              <AppButton
                title="Cancel"
                variant="outline"
                onPress={() => setShowAddModal(false)}
                style={{ flex: 1, marginRight: Spacing.sm }}
              />
              <AppButton
                title="Register Product"
                onPress={handleSubmitProduct}
                style={{ flex: 1, marginLeft: Spacing.sm }}
              />
            </View>
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.md,
    paddingBottom: 100,
  },
  headerCard: {
    marginBottom: Spacing.lg,
    alignItems: 'center',
  },
  tabBar: {
    flexDirection: 'row',
    borderRadius: BorderRadius.md,
    padding: 4,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.sm,
  },
  productCard: {
    padding: Spacing.md,
  },
  productHeader: {
    marginBottom: Spacing.md,
  },
  productInfo: {
    flex: 1,
  },
  productMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Spacing.sm,
  },
  productMetaItem: {
    alignItems: 'center',
  },
  productFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  productBadges: {
    flexDirection: 'row',
    gap: Spacing.xs,
  },
  gradeBadge: {
    paddingHorizontal: Spacing.xs,
    paddingVertical: 2,
    borderRadius: BorderRadius.sm,
  },
  organicBadge: {
    paddingHorizontal: Spacing.xs,
    paddingVertical: 2,
    borderRadius: BorderRadius.sm,
  },
  modalContainer: {
    flex: 1,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.lg,
    paddingTop: 60,
  },
  modalContent: {
    flex: 1,
    padding: Spacing.lg,
  },
  categorySelector: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  categoryOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
  },
  formRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  unitSelector: {
    flexDirection: 'row',
    gap: Spacing.xs,
  },
  unitOption: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  switch: {
    width: 44,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
  },
  switchThumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'white',
  },
  modalActions: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginTop: Spacing.lg,
  },
});