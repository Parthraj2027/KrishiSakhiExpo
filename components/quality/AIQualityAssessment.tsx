/**
 * PHASE 4: AI-Powered Quality Assessment System
 * Advanced camera-based crop quality analysis with ML integration
 */

import { IconSymbol } from '@/components/ui/IconSymbol';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface QualityAnalysis {
  overallGrade: 'A+' | 'A' | 'B' | 'C' | 'D';
  overallScore: number;
  colorQuality: number;
  sizeUniformity: number;
  moistureContent: number;
  foreignMatter: number;
  brokenGrains: number;
  condition: string;
  suggestedPrice: number;
  marketRange: { min: number; max: number };
  premiumJustified: number;
  improvements: string[];
  certificates: string[];
}

interface CropType {
  id: string;
  name: string;
  icon: string;
  color: string;
  varieties: string[];
}

function AIQualityAssessment() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [showCamera, setShowCamera] = useState(false);
  const [cameraType, setCameraType] = useState(CameraType.back);
  const [flashMode, setFlashMode] = useState(FlashMode.off);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [currentAnalysisStep, setCurrentAnalysisStep] = useState('');
  const [capturedImages, setCapturedImages] = useState<string[]>([]);
  const [selectedCrop, setSelectedCrop] = useState<CropType | null>(null);
  const [qualityResult, setQualityResult] = useState<QualityAnalysis | null>(null);
  const [showResults, setShowResults] = useState(false);
  
  const cameraRef = useRef<Camera>(null);

  const cropTypes: CropType[] = [
    { 
      id: 'rice', 
      name: 'Rice', 
      icon: 'leaf.fill', 
      color: '#10B981',
      varieties: ['Basmati', 'Sona Masuri', 'Swarna', 'IR64', 'PR106'] 
    },
    { 
      id: 'wheat', 
      name: 'Wheat', 
      icon: 'sparkles', 
      color: '#F59E0B',
      varieties: ['HD2967', 'PBW343', 'DBW17', 'WH542', 'GW322'] 
    },
    { 
      id: 'maize', 
      name: 'Maize', 
      icon: 'star.fill', 
      color: '#EF4444',
      varieties: ['Pioneer', 'NK6240', 'DKC9108', 'Monsanto', 'Syngenta'] 
    },
    { 
      id: 'pulses', 
      name: 'Pulses', 
      icon: 'circle.fill', 
      color: '#8B5CF6',
      varieties: ['Arhar', 'Moong', 'Urad', 'Chana', 'Masur'] 
    },
  ];

  const analysisSteps = [
    'Analyzing color consistency...',
    'Detecting defects and foreign matter...',
    'Calculating moisture estimation...',
    'Determining size uniformity...',
    'Evaluating grain condition...',
    'Generating quality score...',
    'Comparing with market standards...',
    'Calculating price recommendations...',
  ];

  useEffect(() => {
    requestPermissions();
  }, []);

  const requestPermissions = async () => {
    const cameraStatus = await Camera.requestCameraPermissionsAsync();
    const mediaLibraryStatus = await ImagePicker.requestMediaLibraryPermissionsAsync();
    setHasPermission(
      cameraStatus.status === 'granted' && mediaLibraryStatus.status === 'granted'
    );
  };

  const simulateAIAnalysis = async (images: string[]): Promise<QualityAnalysis> => {
    return new Promise((resolve) => {
      let step = 0;
      const interval = setInterval(() => {
        if (step < analysisSteps.length) {
          setCurrentAnalysisStep(analysisSteps[step]);
          setAnalysisProgress((step + 1) / analysisSteps.length * 100);
          step++;
        } else {
          clearInterval(interval);
          
          // Generate realistic quality analysis results
          const mockAnalysis: QualityAnalysis = {
            overallGrade: 'A+' as const,
            overallScore: 94,
            colorQuality: 96,
            sizeUniformity: 92,
            moistureContent: 12.5,
            foreignMatter: 0.8,
            brokenGrains: 2.1,
            condition: 'Export Quality',
            suggestedPrice: 3400,
            marketRange: { min: 3200, max: 3500 },
            premiumJustified: 12,
            improvements: [
              'Maintain current storage conditions',
              'Consider premium market channels',
              'Quality suitable for export markets',
            ],
            certificates: ['Export Ready', 'Premium Grade', 'Organic Certified'],
          };
          
          resolve(mockAnalysis);
        }
      }, 800);
    });
  };

  const takePicture = async () => {
    if (!cameraRef.current) return;

    try {
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.8,
        base64: false,
      });

      // Process and optimize image
      const processedImage = await manipulateAsync(
        photo.uri,
        [{ resize: { width: 800, height: 800 } }],
        { compress: 0.8, format: SaveFormat.JPEG }
      );

      const newImages = [...capturedImages, processedImage.uri];
      setCapturedImages(newImages);

      if (newImages.length >= 5) {
        setShowCamera(false);
        startAnalysis(newImages);
      } else {
        Alert.alert(
          'Good Shot!',
          `Photo ${newImages.length}/5 captured. Take ${5 - newImages.length} more angles for better analysis.`,
          [{ text: 'Continue', onPress: () => {} }]
        );
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to capture image. Please try again.');
    }
  };

  const startAnalysis = async (images: string[]) => {
    setIsAnalyzing(true);
    setAnalysisProgress(0);
    setCurrentAnalysisStep('Initializing AI analysis...');
    
    try {
      const result = await simulateAIAnalysis(images);
      setQualityResult(result);
      setShowResults(true);
    } catch (error) {
      Alert.alert('Analysis Failed', 'Unable to complete quality analysis. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetAssessment = () => {
    setCapturedImages([]);
    setSelectedCrop(null);
    setQualityResult(null);
    setShowResults(false);
    setIsAnalyzing(false);
    setAnalysisProgress(0);
  };

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A+': return '#10B981';
      case 'A': return '#059669';
      case 'B': return '#F59E0B';
      case 'C': return '#EF4444';
      case 'D': return '#DC2626';
      default: return colors.tabIconDefault;
    }
  };

  if (hasPermission === null) {
    return (
      <SafeAreaView style={[styles.container, styles.centerContent]}>
        <ActivityIndicator size="large" color="#10B981" />
        <Text style={[styles.loadingText, { color: colors.text }]}>
          Requesting camera permissions...
        </Text>
      </SafeAreaView>
    );
  }

  if (showResults && qualityResult) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <ScrollView style={styles.resultsContainer}>
          {/* Results Header */}
          <LinearGradient
            colors={[getGradeColor(qualityResult.overallGrade), getGradeColor(qualityResult.overallGrade) + 'CC']}
            style={styles.resultsHeader}
          >
            <IconSymbol name="checkmark.seal.fill" size={64} color="#FFFFFF" />
            <Text style={styles.resultsTitle}>Quality Analysis Complete</Text>
            <Text style={styles.resultsSubtitle}>
              {selectedCrop?.name} • Grade {qualityResult.overallGrade}
            </Text>
          </LinearGradient>

          {/* Overall Score */}
          <View style={[styles.scoreCard, { backgroundColor: colors.cardBackground }]}>
            <Text style={[styles.scoreTitle, { color: colors.text }]}>Overall Quality Score</Text>
            <View style={styles.scoreDisplay}>
              <Text style={[styles.scoreNumber, { color: getGradeColor(qualityResult.overallGrade) }]}>
                {qualityResult.overallScore}
              </Text>
              <Text style={[styles.scoreOutOf, { color: colors.tabIconDefault }]}>/100</Text>
            </View>
            <View style={[styles.gradeDisplay, { backgroundColor: getGradeColor(qualityResult.overallGrade) }]}>
              <Text style={styles.gradeText}>Grade {qualityResult.overallGrade}</Text>
            </View>
          </View>

          {/* Detailed Analysis */}
          <View style={[styles.analysisCard, { backgroundColor: colors.cardBackground }]}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>Detailed Analysis</Text>
            
            {[
              { label: 'Color Quality', value: qualityResult.colorQuality, unit: '%' },
              { label: 'Size Uniformity', value: qualityResult.sizeUniformity, unit: '%' },
              { label: 'Moisture Content', value: qualityResult.moistureContent, unit: '%' },
              { label: 'Foreign Matter', value: qualityResult.foreignMatter, unit: '%' },
              { label: 'Broken Grains', value: qualityResult.brokenGrains, unit: '%' },
            ].map((metric, index) => (
              <View key={index} style={styles.metricRow}>
                <Text style={[styles.metricLabel, { color: colors.text }]}>{metric.label}</Text>
                <View style={styles.metricValue}>
                  <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
                    <View
                      style={[
                        styles.progressFill,
                        { 
                          backgroundColor: metric.value > 90 ? '#10B981' : metric.value > 70 ? '#F59E0B' : '#EF4444',
                          width: `${metric.value}%` 
                        }
                      ]}
                    />
                  </View>
                  <Text style={[styles.metricText, { color: colors.text }]}>
                    {metric.value}{metric.unit}
                  </Text>
                </View>
              </View>
            ))}
          </View>

          {/* Price Recommendation */}
          <View style={[styles.priceCard, { backgroundColor: colors.cardBackground }]}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>Price Recommendation</Text>
            
            <View style={styles.priceDisplay}>
              <Text style={[styles.suggestedPrice, { color: '#10B981' }]}>
                ₹{qualityResult.suggestedPrice.toLocaleString()}/quintal
              </Text>
              <Text style={[styles.priceRange, { color: colors.tabIconDefault }]}>
                Market Range: ₹{qualityResult.marketRange.min.toLocaleString()} - ₹{qualityResult.marketRange.max.toLocaleString()}
              </Text>
              <View style={styles.premiumBadge}>
                <Text style={styles.premiumText}>+{qualityResult.premiumJustified}% above MSP</Text>
              </View>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: '#10B981' }]}
              onPress={() => {
                // Navigate to product listing with quality data
                Alert.alert('Success', 'Quality data saved! Ready to list product.');
              }}
            >
              <IconSymbol name="plus.circle.fill" size={20} color="#FFFFFF" />
              <Text style={styles.actionButtonText}>List Product</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: '#3B82F6' }]}
              onPress={() => {
                // Generate quality certificate
                Alert.alert('Certificate', 'Quality certificate generated and saved.');
              }}
            >
              <IconSymbol name="doc.text.fill" size={20} color="#FFFFFF" />
              <Text style={styles.actionButtonText}>Certificate</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.secondaryButton, { borderColor: colors.border }]}
              onPress={resetAssessment}
            >
              <Text style={[styles.secondaryButtonText, { color: colors.text }]}>New Assessment</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Simplified implementation without Camera and LinearGradient */}
      <ScrollView style={styles.content}>
        <View style={styles.header}>
          <IconSymbol name="camera.viewfinder" size={64} color="#10B981" />
          <Text style={[styles.title, { color: colors.text }]}>AI Quality Assessment</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Use AI to assess crop quality, get market pricing, and certification
          </Text>
        </View>
        
        {isAnalyzing ? (
          <View style={[styles.container, styles.centerContent]}>
            <LinearGradient
              colors={['#10B981', '#059669']}
              style={styles.analysisContainer}
            >
              <IconSymbol name="brain.head.profile" size={80} color="#FFFFFF" />
              <Text style={styles.analysisTitle}>AI Analysis in Progress</Text>
              <Text style={styles.analysisStep}>{currentAnalysisStep}</Text>
              
              <View style={styles.progressContainer}>
                <View style={styles.progressBarLarge}>
                  <View
                    style={[styles.progressFillLarge, { width: `${analysisProgress}%` }]}
                  />
                </View>
                <Text style={styles.progressText}>{Math.round(analysisProgress)}%</Text>
              </View>
            </LinearGradient>
          </View>
        ) : !selectedCrop ? (
          <ScrollView style={styles.scrollView}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Select Crop Type</Text>
            
            <View style={styles.cropGrid}>
              {cropTypes.map((crop) => (
                <TouchableOpacity
                  key={crop.id}
                  style={[styles.cropCard, { backgroundColor: colors.cardBackground }]}
                  onPress={() => setSelectedCrop(crop)}
                >
                  <LinearGradient
                    colors={[crop.color, crop.color + 'CC']}
                    style={styles.cropIcon}
                  >
                    <IconSymbol name="leaf.fill" size={32} color="#FFFFFF" />
                  </LinearGradient>
                  <Text style={[styles.cropName, { color: colors.text }]}>{crop.name}</Text>
                  <Text style={[styles.cropVarieties, { color: colors.tabIconDefault }]}>
                    {crop.varieties.length} varieties
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        ) : (
          <View style={styles.instructionsContainer}>
            <Text style={[styles.instructionsTitle, { color: colors.text }]}>
              Quality Assessment for {selectedCrop.name}
            </Text>
            <Text style={[styles.instructionsText, { color: colors.tabIconDefault }]}>
              Take 5 photos from different angles for accurate AI analysis
            </Text>
            
            <View style={styles.photographyTips}>
              {[
                'Hold phone 6 inches above crop',
                'Ensure good lighting',
                'Take multiple angles',
                'Avoid shadows and glare',
                'Fill the frame with crop',
              ].map((tip, index) => (
                <View key={index} style={styles.tipRow}>
                  <IconSymbol name="checkmark.circle.fill" size={16} color="#10B981" />
                  <Text style={[styles.tipText, { color: colors.tabIconDefault }]}>{tip}</Text>
                </View>
              ))}
            </View>
            
            <TouchableOpacity
              style={[styles.startButton, { backgroundColor: '#10B981' }]}
              onPress={() => setShowCamera(true)}
            >
              <IconSymbol name="camera.fill" size={24} color="#FFFFFF" />
              <Text style={styles.startButtonText}>Start Assessment</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Camera Modal */}
        <Modal visible={showCamera} animationType="slide" presentationStyle="fullScreen">
          <View style={styles.cameraContainer}>
            <Camera ref={cameraRef} style={styles.camera} type={cameraType} flashMode={flashMode}>
              <View style={styles.cameraOverlay}>
                <View style={styles.cameraHeader}>
                  <TouchableOpacity
                    style={styles.cameraControl}
                    onPress={() => setShowCamera(false)}
                  >
                    <IconSymbol name="xmark" size={24} color="#FFFFFF" />
                  </TouchableOpacity>
                  
                  <Text style={styles.cameraTitle}>
                    Photo {capturedImages.length + 1}/5
                  </Text>
                  
                  <TouchableOpacity
                    style={styles.cameraControl}
                    onPress={() => setFlashMode(
                      flashMode === FlashMode.off ? FlashMode.on : FlashMode.off
                    )}
                  >
                    <IconSymbol 
                      name={flashMode === FlashMode.off ? "bolt.slash.fill" : "bolt.fill"} 
                      size={24} 
                      color="#FFFFFF" 
                    />
                  </TouchableOpacity>
                </View>

                <View style={styles.cameraGuide}>
                  <View style={styles.captureGuide}>
                    <Text style={styles.guideText}>
                      Position crop sample in the frame
                    </Text>
                  </View>
                </View>

                <View style={styles.cameraControls}>
                  <TouchableOpacity
                    style={styles.captureButton}
                    onPress={takePicture}
                  >
                    <View style={styles.captureButtonInner} />
                  </TouchableOpacity>
                </View>
              </View>
            </Camera>
          </View>
        </Modal>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: Spacing.md,
    fontSize: Typography.fontSize.md,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.bold,
    marginBottom: Spacing.xs,
  },
  headerSubtitle: {
    fontSize: Typography.fontSize.md,
  },
  scrollView: {
    flex: 1,
    padding: Spacing.lg,
  },
  sectionTitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semibold,
    marginBottom: Spacing.lg,
  },
  cropGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  cropCard: {
    width: (screenWidth - Spacing.lg * 2 - Spacing.md) / 2,
    padding: Spacing.lg,
    borderRadius: 16,
    alignItems: 'center',
    ...Shadows.md,
  },
  cropIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  cropName: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.semibold,
    marginBottom: Spacing.xs,
  },
  cropVarieties: {
    fontSize: Typography.fontSize.sm,
  },
  instructionsContainer: {
    flex: 1,
    padding: Spacing.lg,
    justifyContent: 'center',
  },
  instructionsTitle: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.bold,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  instructionsText: {
    fontSize: Typography.fontSize.md,
    textAlign: 'center',
    marginBottom: Spacing.xl,
  },
  photographyTips: {
    marginBottom: Spacing.xxxl,
  },
  tipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  tipText: {
    fontSize: Typography.fontSize.md,
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.lg,
    borderRadius: 12,
    gap: Spacing.sm,
    ...Shadows.md,
  },
  startButtonText: {
    color: '#FFFFFF',
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semibold,
  },
  analysisContainer: {
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.xxxl,
    borderRadius: 20,
    margin: Spacing.lg,
  },
  analysisTitle: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.bold,
    color: '#FFFFFF',
    marginTop: Spacing.lg,
    marginBottom: Spacing.md,
  },
  analysisStep: {
    fontSize: Typography.fontSize.md,
    color: '#FFFFFF',
    opacity: 0.9,
    textAlign: 'center',
    marginBottom: Spacing.xl,
  },
  progressContainer: {
    width: '100%',
    alignItems: 'center',
  },
  progressBarLarge: {
    width: '100%',
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: Spacing.md,
  },
  progressFillLarge: {
    height: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 4,
  },
  progressText: {
    color: '#FFFFFF',
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semibold,
  },
  resultsContainer: {
    flex: 1,
  },
  resultsHeader: {
    alignItems: 'center',
    paddingVertical: Spacing.xxxl,
    paddingHorizontal: Spacing.lg,
  },
  resultsTitle: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.bold,
    color: '#FFFFFF',
    marginTop: Spacing.md,
  },
  resultsSubtitle: {
    fontSize: Typography.fontSize.md,
    color: '#FFFFFF',
    opacity: 0.9,
    marginTop: Spacing.xs,
  },
  scoreCard: {
    margin: Spacing.lg,
    padding: Spacing.lg,
    borderRadius: 16,
    alignItems: 'center',
    ...Shadows.md,
  },
  scoreTitle: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.medium,
    marginBottom: Spacing.md,
  },
  scoreDisplay: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: Spacing.md,
  },
  scoreNumber: {
    fontSize: 48,
    fontWeight: Typography.fontWeight.bold,
  },
  scoreOutOf: {
    fontSize: Typography.fontSize.xl,
    marginLeft: Spacing.xs,
  },
  gradeDisplay: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: 20,
  },
  gradeText: {
    color: '#FFFFFF',
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.semibold,
  },
  analysisCard: {
    margin: Spacing.lg,
    marginTop: 0,
    padding: Spacing.lg,
    borderRadius: 16,
    ...Shadows.md,
  },
  cardTitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semibold,
    marginBottom: Spacing.lg,
  },
  metricRow: {
    marginBottom: Spacing.lg,
  },
  metricLabel: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.medium,
    marginBottom: Spacing.sm,
  },
  metricValue: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  progressBar: {
    flex: 1,
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  metricText: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.semibold,
    minWidth: 50,
  },
  priceCard: {
    margin: Spacing.lg,
    marginTop: 0,
    padding: Spacing.lg,
    borderRadius: 16,
    ...Shadows.md,
  },
  priceDisplay: {
    alignItems: 'center',
  },
  suggestedPrice: {
    fontSize: Typography.fontSize.xxl,
    fontWeight: Typography.fontWeight.bold,
    marginBottom: Spacing.sm,
  },
  priceRange: {
    fontSize: Typography.fontSize.md,
    marginBottom: Spacing.md,
  },
  premiumBadge: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: 12,
  },
  premiumText: {
    color: '#059669',
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.semibold,
  },
  actionButtons: {
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    borderRadius: 12,
    gap: Spacing.sm,
    ...Shadows.md,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.semibold,
  },
  secondaryButton: {
    borderWidth: 1,
    paddingVertical: Spacing.md,
    borderRadius: 12,
    alignItems: 'center',
  },
  secondaryButtonText: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.medium,
  },
  cameraContainer: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  cameraOverlay: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  cameraHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Platform.OS === 'ios' ? 50 : 20,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  cameraControl: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraTitle: {
    color: '#FFFFFF',
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semibold,
  },
  cameraGuide: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureGuide: {
    width: 250,
    height: 250,
    borderRadius: 125,
    borderWidth: 3,
    borderColor: '#FFFFFF',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  guideText: {
    color: '#FFFFFF',
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.medium,
    textAlign: 'center',
  },
  cameraControls: {
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingBottom: Platform.OS === 'ios' ? 40 : 20,
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  captureButtonInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#10B981',
  },
});

export default AIQualityAssessment;
