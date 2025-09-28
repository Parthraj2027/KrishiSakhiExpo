/**
 * AI-Powered Quality Assessment Screen
 * Features: Camera integration, multi-angle capture, real-time analysis, quality scoring
 */

import AppButton from '@/components/ui/AppButton';
import Card from '@/components/ui/Card';
import { IconSymbol } from '@/components/ui/IconSymbol';
import AppText from '@/components/ui/Text';
import { Colors } from '@/constants/Colors';
import { BorderRadius, Spacing } from '@/constants/Design';
import { useColorScheme } from '@/hooks/useColorScheme';
import * as ImagePicker from 'expo-image-picker';
import React, { useState } from 'react';
import {
    Alert,
    Dimensions,
    Image,
    Modal,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View
} from 'react-native';

const { width, height } = Dimensions.get('window');

interface QualityResult {
  overallScore: number;
  grade: 'Premium' | 'Grade-A' | 'Grade-B' | 'Grade-C';
  metrics: {
    color: { score: number; description: string };
    size: { score: number; description: string };
    texture: { score: number; description: string };
    freshness: { score: number; description: string };
    defects: { score: number; description: string };
  };
  moistureContent: number;
  recommendations: string[];
  marketValue: {
    estimatedPrice: number;
    priceRange: { min: number; max: number };
  };
  timestamp: string;
}

interface CapturedImage {
  uri: string;
  angle: string;
  timestamp: string;
}

export default function QualityAssessmentScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  
  const [capturedImages, setCapturedImages] = useState<CapturedImage[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<QualityResult | null>(null);
  const [currentAngle, setCurrentAngle] = useState<string>('front');
  const [cropType, setCropType] = useState<string>('rice');
  const [showImagePicker, setShowImagePicker] = useState(false);

  const requiredAngles = ['front', 'back', 'side', 'top'];
  const cropTypes = [
    { value: 'rice', label: 'Rice', icon: 'leaf' },
    { value: 'wheat', label: 'Wheat', icon: 'leaf.fill' },
    { value: 'onion', label: 'Onion', icon: 'circle' },
    { value: 'potato', label: 'Potato', icon: 'oval' },
    { value: 'tomato', label: 'Tomato', icon: 'circle.fill' },
  ];

  const pickImageFromGallery = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Please grant camera roll permissions');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      const newImage: CapturedImage = {
        uri: result.assets[0].uri,
        angle: currentAngle,
        timestamp: new Date().toISOString(),
      };

      setCapturedImages(prev => {
        const filtered = prev.filter(img => img.angle !== currentAngle);
        return [...filtered, newImage];
      });
    }
    setShowImagePicker(false);
  };

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Please grant camera permissions');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      const newImage: CapturedImage = {
        uri: result.assets[0].uri,
        angle: currentAngle,
        timestamp: new Date().toISOString(),
      };

      setCapturedImages(prev => {
        const filtered = prev.filter(img => img.angle !== currentAngle);
        return [...filtered, newImage];
      });

      // Move to next angle
      const nextAngleIndex = requiredAngles.indexOf(currentAngle) + 1;
      if (nextAngleIndex < requiredAngles.length) {
        setCurrentAngle(requiredAngles[nextAngleIndex]);
      }
    }
    setShowImagePicker(false);
  };

  const analyzeImages = async () => {
    if (capturedImages.length === 0) {
      Alert.alert('No Images', 'Please capture at least one image to analyze');
      return;
    }

    setIsAnalyzing(true);
    
    // Simulate AI analysis with realistic processing time
    setTimeout(() => {
      const mockResult: QualityResult = {
        overallScore: Math.floor(Math.random() * 30) + 70, // 70-100
        grade: 'Grade-A',
        metrics: {
          color: { score: 85, description: 'Good color uniformity with minimal discoloration' },
          size: { score: 90, description: 'Consistent size distribution, meets market standards' },
          texture: { score: 78, description: 'Smooth texture with minor surface irregularities' },
          freshness: { score: 92, description: 'Excellent freshness indicators, recently harvested' },
          defects: { score: 88, description: 'Minimal defects detected, within acceptable limits' },
        },
        moistureContent: Math.floor(Math.random() * 10) + 12, // 12-22%
        recommendations: [
          'Store in cool, dry place to maintain quality',
          'Consider sorting to remove any defective pieces',
          'Optimal for immediate market sale',
          'Monitor moisture levels to prevent spoilage',
        ],
        marketValue: {
          estimatedPrice: Math.floor(Math.random() * 500) + 2000,
          priceRange: { min: 1800, max: 2300 },
        },
        timestamp: new Date().toISOString(),
      };

      // Determine grade based on overall score
      if (mockResult.overallScore >= 90) mockResult.grade = 'Premium';
      else if (mockResult.overallScore >= 80) mockResult.grade = 'Grade-A';
      else if (mockResult.overallScore >= 70) mockResult.grade = 'Grade-B';
      else mockResult.grade = 'Grade-C';

      setAnalysisResult(mockResult);
      setIsAnalyzing(false);
    }, 3000);
  };

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'Premium': return '#FFD700';
      case 'Grade-A': return colors.success;
      case 'Grade-B': return colors.warning;
      case 'Grade-C': return colors.error;
      default: return colors.tabIconDefault;
    }
  };

  const renderCropSelector = () => (
    <Card style={{ marginBottom: Spacing.lg }}>
      <AppText variant="h4" weight="semibold" style={{ marginBottom: Spacing.md }}>
        Select Crop Type
      </AppText>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.cropSelector}>
          {cropTypes.map((crop) => (
            <TouchableOpacity
              key={crop.value}
              style={[
                styles.cropOption,
                {
                  backgroundColor: cropType === crop.value ? colors.primary : colors.cardBackground,
                  borderColor: colors.cardBorder,
                }
              ]}
              onPress={() => setCropType(crop.value)}
            >
              <IconSymbol 
                name={crop.icon as any} 
                size={24} 
                color={cropType === crop.value ? 'white' : colors.icon} 
              />
              <AppText 
                variant="body2" 
                style={{
                  color: cropType === crop.value ? 'white' : colors.text,
                  marginTop: Spacing.xs,
                }}
              >
                {crop.label}
              </AppText>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </Card>
  );

  const renderImageCapture = () => (
    <Card>
      <AppText variant="h4" weight="semibold" style={{ marginBottom: Spacing.md }}>
        Capture Images ({capturedImages.length}/{requiredAngles.length})
      </AppText>
      
      <View style={styles.captureGrid}>
        {requiredAngles.map((angle) => {
          const image = capturedImages.find(img => img.angle === angle);
          return (
            <TouchableOpacity
              key={angle}
              style={[
                styles.captureSlot,
                { 
                  backgroundColor: image ? colors.success : colors.cardBackground,
                  borderColor: colors.cardBorder,
                }
              ]}
              onPress={() => {
                setCurrentAngle(angle);
                setShowImagePicker(true);
              }}
            >
              {image ? (
                <View style={styles.capturedImageContainer}>
                  <Image source={{ uri: image.uri }} style={styles.capturedImage} />
                  <View style={styles.capturedOverlay}>
                    <IconSymbol name="checkmark.circle.fill" size={24} color="white" />
                  </View>
                </View>
              ) : (
                <View style={styles.emptyCaptureSlot}>
                  <IconSymbol name="camera" size={32} color={colors.icon} />
                  <AppText variant="caption" color="textSecondary" style={{ marginTop: Spacing.xs }}>
                    {angle.toUpperCase()}
                  </AppText>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
      
      {capturedImages.length > 0 && (
        <AppButton
          title={isAnalyzing ? "Analyzing..." : "Analyze Quality"}
          onPress={analyzeImages}
          loading={isAnalyzing}
          style={{ marginTop: Spacing.md }}
        />
      )}
    </Card>
  );

  const renderAnalysisResult = () => {
    if (!analysisResult) return null;

    return (
      <Card style={{ marginTop: Spacing.lg }}>
        <View style={styles.resultHeader}>
          <View>
            <AppText variant="h3" weight="bold">
              Quality Score: {analysisResult.overallScore}/100
            </AppText>
            <View style={[
              styles.gradeTag,
              { backgroundColor: getGradeColor(analysisResult.grade) }
            ]}>
              <AppText variant="body2" weight="semibold" style={{ color: 'white' }}>
                {analysisResult.grade}
              </AppText>
            </View>
          </View>
          <View style={styles.priceEstimate}>
            <AppText variant="body2" color="textSecondary">
              Estimated Price
            </AppText>
            <AppText variant="h4" weight="bold" color="success">
              ₹{analysisResult.marketValue.estimatedPrice}
            </AppText>
            <AppText variant="caption" color="textSecondary">
              per quintal
            </AppText>
          </View>
        </View>

        <View style={styles.metricsContainer}>
          <AppText variant="h4" weight="semibold" style={{ marginBottom: Spacing.md }}>
            Quality Metrics
          </AppText>
          {Object.entries(analysisResult.metrics).map(([key, metric]) => (
            <View key={key} style={styles.metricItem}>
              <View style={styles.metricHeader}>
                <AppText variant="body1" weight="semibold" style={{ textTransform: 'capitalize' }}>
                  {key}
                </AppText>
                <AppText variant="body2" color="primary" weight="semibold">
                  {metric.score}/100
                </AppText>
              </View>
              <View style={styles.progressBar}>
                <View 
                  style={[
                    styles.progressFill,
                    { 
                      width: `${metric.score}%`,
                      backgroundColor: metric.score >= 80 ? colors.success : 
                                     metric.score >= 60 ? colors.warning : colors.error
                    }
                  ]} 
                />
              </View>
              <AppText variant="caption" color="textSecondary">
                {metric.description}
              </AppText>
            </View>
          ))}
        </View>

        <View style={styles.recommendations}>
          <AppText variant="h4" weight="semibold" style={{ marginBottom: Spacing.md }}>
            Recommendations
          </AppText>
          {analysisResult.recommendations.map((rec, index) => (
            <View key={index} style={styles.recommendationItem}>
              <IconSymbol name="checkmark.circle" size={16} color={colors.success} />
              <AppText variant="body2" style={{ marginLeft: Spacing.sm, flex: 1 }}>
                {rec}
              </AppText>
            </View>
          ))}
        </View>

        <View style={styles.actionButtons}>
          <AppButton
            title="Save Report"
            variant="outline"
            style={{ flex: 1, marginRight: Spacing.sm }}
            onPress={() => Alert.alert('Saved', 'Quality report saved to your records')}
          />
          <AppButton
            title="Share Results"
            style={{ flex: 1, marginLeft: Spacing.sm }}
            onPress={() => Alert.alert('Share', 'Quality report shared successfully')}
          />
        </View>
      </Card>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Card style={styles.headerCard}>
          <AppText variant="h2" weight="bold" align="center">
            AI Quality Assessment 🤖
          </AppText>
          <AppText variant="body1" color="textSecondary" align="center">
            Capture multiple angles of your crop for comprehensive quality analysis
          </AppText>
        </Card>

        {renderCropSelector()}
        {renderImageCapture()}
        {renderAnalysisResult()}
      </ScrollView>

      {/* Image Picker Modal */}
      <Modal
        visible={showImagePicker}
        transparent
        animationType="slide"
        onRequestClose={() => setShowImagePicker(false)}
      >
        <View style={styles.modalOverlay}>
          <Card style={styles.imagePickerModal}>
            <AppText variant="h4" weight="semibold" style={{ marginBottom: Spacing.lg }}>
              Capture {currentAngle.toUpperCase()} View
            </AppText>
            
            <View style={styles.imagePickerButtons}>
              <AppButton
                title="Take Photo"
                onPress={takePhoto}
                style={{ marginBottom: Spacing.md }}
              />
              <AppButton
                title="Choose from Gallery"
                variant="outline"
                onPress={pickImageFromGallery}
                style={{ marginBottom: Spacing.md }}
              />
            </View>
            
            <AppButton
              title="Cancel"
              variant="ghost"
              onPress={() => setShowImagePicker(false)}
            />
          </Card>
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
  cropSelector: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  cropOption: {
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    minWidth: 80,
  },
  captureGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  captureSlot: {
    width: (width - Spacing.md * 3) / 2,
    height: 120,
    borderRadius: BorderRadius.md,
    borderWidth: 2,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  capturedImageContainer: {
    width: '100%',
    height: '100%',
    position: 'relative',
  },
  capturedImage: {
    width: '100%',
    height: '100%',
    borderRadius: BorderRadius.md,
  },
  capturedOverlay: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 12,
    padding: 4,
  },
  emptyCaptureSlot: {
    alignItems: 'center',
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.lg,
  },
  gradeTag: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
    marginTop: Spacing.xs,
    alignSelf: 'flex-start',
  },
  priceEstimate: {
    alignItems: 'flex-end',
  },
  metricsContainer: {
    marginBottom: Spacing.lg,
  },
  metricItem: {
    marginBottom: Spacing.md,
  },
  metricHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.xs,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#E5E7EB',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: Spacing.xs,
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  recommendations: {
    marginBottom: Spacing.lg,
  },
  recommendationItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Spacing.sm,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    paddingHorizontal: Spacing.lg,
  },
  imagePickerModal: {
    padding: Spacing.lg,
  },
  imagePickerButtons: {
    marginBottom: Spacing.md,
  },
});
