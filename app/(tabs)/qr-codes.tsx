import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    Alert,
    Dimensions,
    Modal,
    ScrollView,
    Share,
    StyleSheet,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import AppText from '../../components/ui/Text';

const { width } = Dimensions.get('window');

interface QRCodeData {
  id: string;
  title: string;
  type: 'product' | 'batch' | 'certificate' | 'contact' | 'location' | 'website';
  data: any;
  qrValue: string;
  createdAt: string;
  scanCount: number;
  isActive: boolean;
  customDesign: {
    logo?: string;
    color: string;
    backgroundColor: string;
    size: number;
  };
}

export default function QRCodeScreen() {
  const [qrCodes, setQrCodes] = useState<QRCodeData[]>([
    {
      id: 'qr_001',
      title: 'Organic Rice Batch #001',
      type: 'batch',
      data: {
        batchId: 'BCH-2024-001',
        productName: 'Organic Basmati Rice',
        farmer: 'Rajesh Kumar',
        harvestDate: '2023-11-20',
        location: 'Cuttack, Odisha',
        certification: 'Organic India Certified',
        qualityScore: 9.2,
      },
      qrValue: JSON.stringify({
        type: 'batch',
        batchId: 'BCH-2024-001',
        productName: 'Organic Basmati Rice',
        farmer: 'Rajesh Kumar',
        url: 'https://krishi-sakhi.com/batch/BCH-2024-001'
      }),
      createdAt: '2024-01-10T08:00:00Z',
      scanCount: 15,
      isActive: true,
      customDesign: {
        color: '#4CAF50',
        backgroundColor: '#ffffff',
        size: 200,
      },
    },
    {
      id: 'qr_002',
      title: 'Farm Contact Information',
      type: 'contact',
      data: {
        name: 'Rajesh Kumar',
        phone: '+91-9876543210',
        email: 'rajesh.kumar@example.com',
        address: 'Village Khurda, Cuttack, Odisha',
        farmSize: '5 acres',
        crops: ['Rice', 'Wheat', 'Vegetables'],
      },
      qrValue: JSON.stringify({
        type: 'contact',
        name: 'Rajesh Kumar',
        phone: '+91-9876543210',
        email: 'rajesh.kumar@example.com',
        address: 'Village Khurda, Cuttack, Odisha',
      }),
      createdAt: '2024-01-05T10:30:00Z',
      scanCount: 8,
      isActive: true,
      customDesign: {
        color: '#2196F3',
        backgroundColor: '#ffffff',
        size: 200,
      },
    },
    {
      id: 'qr_003',
      title: 'Organic Certification',
      type: 'certificate',
      data: {
        certificateId: 'ORG-CERT-2024-001',
        issuer: 'Organic India',
        farmerName: 'Rajesh Kumar',
        farmLocation: 'Cuttack, Odisha',
        validFrom: '2024-01-01',
        validUntil: '2024-12-31',
        crops: ['Basmati Rice', 'Wheat'],
      },
      qrValue: JSON.stringify({
        type: 'certificate',
        certificateId: 'ORG-CERT-2024-001',
        issuer: 'Organic India',
        url: 'https://krishi-sakhi.com/certificate/ORG-CERT-2024-001'
      }),
      createdAt: '2024-01-01T12:00:00Z',
      scanCount: 22,
      isActive: true,
      customDesign: {
        color: '#FF9800',
        backgroundColor: '#ffffff',
        size: 200,
      },
    },
  ]);

  const [selectedQR, setSelectedQR] = useState<QRCodeData | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newQR, setNewQR] = useState({
    title: '',
    type: 'product' as QRCodeData['type'],
    data: {},
    customDesign: {
      color: '#4CAF50',
      backgroundColor: '#ffffff',
      size: 200,
    },
  });

  const QRCodePlaceholder = ({ value, size, color }: { value: string; size: number; color: string }) => (
    <View style={{
      width: size,
      height: size,
      backgroundColor: '#f0f0f0',
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 8,
      borderWidth: 2,
      borderColor: color,
    }}>
      <Ionicons name="qr-code-outline" size={size * 0.4} color={color} />
      <AppText variant="caption" color="textSecondary" style={{ marginTop: 4, textAlign: 'center' }}>
        QR Code\n{value.substring(0, 10)}...
      </AppText>
    </View>
  );

  const getTypeIcon = (type: QRCodeData['type']): string => {
    const icons = {
      product: 'leaf-outline',
      batch: 'layers-outline',
      certificate: 'ribbon-outline',
      contact: 'person-outline',
      location: 'location-outline',
      website: 'globe-outline',
    };
    return icons[type] || 'qr-code-outline';
  };

  const getTypeColor = (type: QRCodeData['type']): string => {
    const colors = {
      product: '#4CAF50',
      batch: '#2196F3',
      certificate: '#FF9800',
      contact: '#9C27B0',
      location: '#F44336',
      website: '#00BCD4',
    };
    return colors[type] || '#757575';
  };

  const handleCreateQR = () => {
    if (!newQR.title.trim()) {
      Alert.alert('Error', 'Please enter a title for the QR code');
      return;
    }

    const qrData: QRCodeData = {
      id: `qr_${Date.now()}`,
      title: newQR.title,
      type: newQR.type,
      data: newQR.data,
      qrValue: JSON.stringify({
        type: newQR.type,
        title: newQR.title,
        timestamp: new Date().toISOString(),
        ...newQR.data,
      }),
      createdAt: new Date().toISOString(),
      scanCount: 0,
      isActive: true,
      customDesign: newQR.customDesign,
    };

    setQrCodes(prev => [qrData, ...prev]);
    setNewQR({
      title: '',
      type: 'product',
      data: {},
      customDesign: {
        color: '#4CAF50',
        backgroundColor: '#ffffff',
        size: 200,
      },
    });
    setShowCreateModal(false);
    Alert.alert('Success', 'QR code created successfully!');
  };

  const handleSaveQR = async () => {
    Alert.alert('Info', 'QR code save functionality requires additional setup. Please install react-native-view-shot and expo-media-library for full functionality.');
  };

  const handleShareQR = async () => {
    try {
      if (selectedQR) {
        await Share.share({
          message: `Check out this QR code for ${selectedQR.title}:\n\n${selectedQR.qrValue}`,
          title: selectedQR.title,
        });
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to share QR code');
    }
  };

  const handleToggleStatus = (qrId: string) => {
    setQrCodes(prev => prev.map(qr => 
      qr.id === qrId ? { ...qr, isActive: !qr.isActive } : qr
    ));
  };

  const QRCodeCard = ({ qrCode }: { qrCode: QRCodeData }) => (
    <Card style={styles.qrCard} shadow>
      <View style={styles.qrHeader}>
        <View style={styles.qrInfo}>
          <View style={styles.qrTitleRow}>
            <View style={[styles.typeIcon, { backgroundColor: getTypeColor(qrCode.type) }]}>
              <Ionicons name={getTypeIcon(qrCode.type) as any} size={16} color="white" />
            </View>
            <AppText variant="body1" weight="semibold" style={styles.qrTitle}>
              {qrCode.title}
            </AppText>
          </View>
          <View style={styles.qrMeta}>
            <AppText variant="caption" color="textSecondary">
              {qrCode.type.replace('_', ' ').toUpperCase()}
            </AppText>
            <View style={styles.statusContainer}>
              <View style={[
                styles.statusDot, 
                { backgroundColor: qrCode.isActive ? '#4CAF50' : '#F44336' }
              ]} />
              <AppText variant="caption" color="textSecondary">
                {qrCode.isActive ? 'Active' : 'Inactive'}
              </AppText>
            </View>
          </View>
        </View>
        <View style={styles.qrPreview}>
          <QRCodePlaceholder
            value={qrCode.qrValue}
            size={60}
            color={qrCode.customDesign.color}
          />
        </View>
      </View>

      <View style={styles.qrStats}>
        <View style={styles.statItem}>
          <Ionicons name="eye-outline" size={16} color="#666" />
          <AppText variant="caption" color="textSecondary">
            {qrCode.scanCount} scans
          </AppText>
        </View>
        <View style={styles.statItem}>
          <Ionicons name="calendar-outline" size={16} color="#666" />
          <AppText variant="caption" color="textSecondary">
            {new Date(qrCode.createdAt).toLocaleDateString()}
          </AppText>
        </View>
      </View>

      <View style={styles.qrActions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => {
            setSelectedQR(qrCode);
            setShowDetailsModal(true);
          }}
        >
          <Ionicons name="eye-outline" size={16} color="#4CAF50" />
          <AppText variant="caption" color="primary">View</AppText>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => handleToggleStatus(qrCode.id)}
        >
          <Ionicons 
            name={qrCode.isActive ? "pause-outline" : "play-outline"} 
            size={16} 
            color="#FF9800" 
          />
          <AppText variant="caption" style={{ color: '#FF9800' }}>
            {qrCode.isActive ? 'Deactivate' : 'Activate'}
          </AppText>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => {
            setSelectedQR(qrCode);
            handleShareQR();
          }}
        >
          <Ionicons name="share-outline" size={16} color="#2196F3" />
          <AppText variant="caption" style={{ color: '#2196F3' }}>Share</AppText>
        </TouchableOpacity>
      </View>
    </Card>
  );

  const QRTypeSelector = () => (
    <View style={styles.typeSelector}>
      <AppText variant="body2" weight="medium" style={styles.selectorLabel}>
        QR Code Type:
      </AppText>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {(['product', 'batch', 'certificate', 'contact', 'location', 'website'] as QRCodeData['type'][]).map(type => (
          <TouchableOpacity
            key={type}
            style={[
              styles.typeOption,
              { borderColor: getTypeColor(type) },
              newQR.type === type && { backgroundColor: getTypeColor(type) }
            ]}
            onPress={() => setNewQR(prev => ({ ...prev, type }))}
          >
            <Ionicons
              name={getTypeIcon(type) as any}
              size={18}
              color={newQR.type === type ? 'white' : getTypeColor(type)}
            />
            <AppText
              variant="caption"
              style={{
                color: newQR.type === type ? 'white' : getTypeColor(type),
                marginLeft: 4,
              }}
            >
              {type.toUpperCase()}
            </AppText>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <AppText variant="h2" weight="bold">QR Code Manager</AppText>
        <AppText variant="body2" color="textSecondary">
          Generate and manage QR codes for your products
        </AppText>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.statsContainer}>
        <Card style={styles.statCard} shadow>
          <Ionicons name="qr-code-outline" size={24} color="#4CAF50" />
          <AppText variant="h3" weight="bold">{qrCodes.length}</AppText>
          <AppText variant="caption" color="textSecondary">Total QR Codes</AppText>
        </Card>
        <Card style={styles.statCard} shadow>
          <Ionicons name="eye-outline" size={24} color="#2196F3" />
          <AppText variant="h3" weight="bold">
            {qrCodes.reduce((sum, qr) => sum + qr.scanCount, 0)}
          </AppText>
          <AppText variant="caption" color="textSecondary">Total Scans</AppText>
        </Card>
        <Card style={styles.statCard} shadow>
          <Ionicons name="checkmark-circle-outline" size={24} color="#4CAF50" />
          <AppText variant="h3" weight="bold">
            {qrCodes.filter(qr => qr.isActive).length}
          </AppText>
          <AppText variant="caption" color="textSecondary">Active</AppText>
        </Card>
      </ScrollView>

      <ScrollView style={styles.qrList}>
        {qrCodes.map(qrCode => (
          <QRCodeCard key={qrCode.id} qrCode={qrCode} />
        ))}
      </ScrollView>

      <TouchableOpacity
        style={styles.fab}
        onPress={() => setShowCreateModal(true)}
      >
        <Ionicons name="add" size={24} color="white" />
      </TouchableOpacity>

      {/* QR Details Modal */}
      <Modal visible={showDetailsModal} animationType="slide" presentationStyle="pageSheet">
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowDetailsModal(false)}>
              <AppText variant="body1" color="primary">Close</AppText>
            </TouchableOpacity>
            <AppText variant="h4" weight="semibold">QR Code Details</AppText>
            <TouchableOpacity onPress={() => Alert.alert('Info', 'Install react-native-view-shot for save functionality')}>
              <AppText variant="body1" color="success">Save</AppText>
            </TouchableOpacity>
          </View>

          {selectedQR && (
            <ScrollView style={styles.modalContent}>
              <View style={styles.qrDisplayContainer}>
                <AppText variant="h3" weight="bold" style={styles.qrDisplayTitle}>
                  {selectedQR.title}
                </AppText>
                <QRCodePlaceholder
                  value={selectedQR.qrValue}
                  size={selectedQR.customDesign.size}
                  color={selectedQR.customDesign.color}
                />
                <AppText variant="caption" color="textSecondary" style={styles.qrDisplaySubtitle}>
                  Scan to view {selectedQR.type} information
                </AppText>
              </View>

              <Card style={styles.qrDetailsCard} shadow>
                <AppText variant="h4" weight="semibold" style={styles.detailsTitle}>
                  Information
                </AppText>
                
                <View style={styles.detailRow}>
                  <AppText variant="body2" color="textSecondary">Type:</AppText>
                  <AppText variant="body2" weight="medium">
                    {selectedQR.type.replace('_', ' ').toUpperCase()}
                  </AppText>
                </View>
                
                <View style={styles.detailRow}>
                  <AppText variant="body2" color="textSecondary">Created:</AppText>
                  <AppText variant="body2" weight="medium">
                    {new Date(selectedQR.createdAt).toLocaleDateString()}
                  </AppText>
                </View>
                
                <View style={styles.detailRow}>
                  <AppText variant="body2" color="textSecondary">Scans:</AppText>
                  <AppText variant="body2" weight="medium">{selectedQR.scanCount}</AppText>
                </View>
                
                <View style={styles.detailRow}>
                  <AppText variant="body2" color="textSecondary">Status:</AppText>
                  <AppText 
                    variant="body2" 
                    weight="medium"
                    style={{ color: selectedQR.isActive ? '#4CAF50' : '#F44336' }}
                  >
                    {selectedQR.isActive ? 'Active' : 'Inactive'}
                  </AppText>
                </View>
              </Card>

              {Object.keys(selectedQR.data).length > 0 && (
                <Card style={styles.qrDetailsCard} shadow>
                  <AppText variant="h4" weight="semibold" style={styles.detailsTitle}>
                    Data Content
                  </AppText>
                  {Object.entries(selectedQR.data).map(([key, value]) => (
                    <View key={key} style={styles.detailRow}>
                      <AppText variant="body2" color="textSecondary">
                        {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}:
                      </AppText>
                      <AppText variant="body2" weight="medium">
                        {Array.isArray(value) ? value.join(', ') : String(value)}
                      </AppText>
                    </View>
                  ))}
                </Card>
              )}
            </ScrollView>
          )}
        </SafeAreaView>
      </Modal>

      {/* Create QR Modal */}
      <Modal visible={showCreateModal} animationType="slide" presentationStyle="pageSheet">
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowCreateModal(false)}>
              <AppText variant="body1" color="error">Cancel</AppText>
            </TouchableOpacity>
            <AppText variant="h4" weight="semibold">Create QR Code</AppText>
            <TouchableOpacity onPress={handleCreateQR}>
              <AppText variant="body1" color="success">Create</AppText>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent}>
            <View style={styles.inputGroup}>
              <AppText variant="body2" weight="medium" style={styles.inputLabel}>
                Title *
              </AppText>
              <Input
                value={newQR.title}
                onChangeText={(text) => setNewQR(prev => ({ ...prev, title: text }))}
                placeholder="Enter QR code title"
              />
            </View>

            <QRTypeSelector />

            <View style={styles.colorSelector}>
              <AppText variant="body2" weight="medium" style={styles.inputLabel}>
                QR Code Color:
              </AppText>
              <View style={styles.colorOptions}>
                {['#4CAF50', '#2196F3', '#FF9800', '#9C27B0', '#F44336', '#00BCD4'].map(color => (
                  <TouchableOpacity
                    key={color}
                    style={[
                      styles.colorOption,
                      { backgroundColor: color },
                      newQR.customDesign.color === color && styles.selectedColor
                    ]}
                    onPress={() => setNewQR(prev => ({
                      ...prev,
                      customDesign: { ...prev.customDesign, color }
                    }))}
                  />
                ))}
              </View>
            </View>

            <View style={styles.previewContainer}>
              <AppText variant="body2" weight="medium" style={styles.inputLabel}>
                Preview:
              </AppText>
              <View style={styles.qrPreviewLarge}>
                <QRCodePlaceholder
                  value={newQR.title || 'Sample QR Code'}
                  size={150}
                  color={newQR.customDesign.color}
                />
              </View>
            </View>
          </ScrollView>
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
  qrList: { flex: 1, paddingHorizontal: 20 },
  qrCard: { padding: 16, marginBottom: 12 },
  qrHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  qrInfo: { flex: 1 },
  qrTitleRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  typeIcon: { width: 24, height: 24, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 8 },
  qrTitle: { flex: 1 },
  qrMeta: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  statusContainer: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  statusDot: { width: 6, height: 6, borderRadius: 3 },
  qrPreview: { padding: 8, backgroundColor: '#f5f5f5', borderRadius: 8 },
  qrStats: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12, paddingTop: 8, borderTopWidth: 1, borderTopColor: '#f0f0f0' },
  statItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  qrActions: { flexDirection: 'row', justifyContent: 'space-around', paddingTop: 8, borderTopWidth: 1, borderTopColor: '#f0f0f0' },
  actionButton: { alignItems: 'center', gap: 2 },
  fab: { position: 'absolute', bottom: 30, right: 30, width: 56, height: 56, borderRadius: 28, backgroundColor: '#4CAF50', justifyContent: 'center', alignItems: 'center', elevation: 8 },
  modalContainer: { flex: 1, backgroundColor: '#f8f9fa' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, backgroundColor: 'white', borderBottomWidth: 1, borderBottomColor: '#e0e0e0' },
  modalContent: { flex: 1, padding: 20 },
  qrDisplayContainer: { alignItems: 'center', padding: 30, backgroundColor: 'white', borderRadius: 12, marginBottom: 20 },
  qrDisplayTitle: { marginBottom: 20, textAlign: 'center' },
  qrDisplaySubtitle: { marginTop: 20, textAlign: 'center' },
  qrDetailsCard: { padding: 16, marginBottom: 16 },
  detailsTitle: { marginBottom: 12 },
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 6 },
  inputGroup: { marginBottom: 20 },
  inputLabel: { marginBottom: 8 },
  typeSelector: { marginBottom: 20 },
  selectorLabel: { marginBottom: 12 },
  typeOption: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20, borderWidth: 2, marginRight: 8 },
  colorSelector: { marginBottom: 20 },
  colorOptions: { flexDirection: 'row', gap: 12 },
  colorOption: { width: 40, height: 40, borderRadius: 20, borderWidth: 3, borderColor: 'transparent' },
  selectedColor: { borderColor: '#333' },
  previewContainer: { marginBottom: 20 },
  qrPreviewLarge: { alignItems: 'center', padding: 20, backgroundColor: 'white', borderRadius: 12 },
});