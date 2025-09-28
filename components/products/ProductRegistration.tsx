/**
 * PHASE 3: Product Registration & Batch Creation System
 * Comprehensive crop registration with batch tracking and inventory management
 */

import { IconSymbol } from '@/components/ui/IconSymbol';
import { Colors } from '@/constants/Colors';
import { Shadows, Spacing, Typography } from '@/constants/Design';
import { useColorScheme } from '@/hooks/useColorScheme';
import React, { useRef, useState } from 'react';
import {
    Alert,
    Dimensions,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width: screenWidth } = Dimensions.get('window');

interface ProductRegistrationData {
  // Step 1: Crop Selection
  cropType: string;
  variety: string;
  season: string;
  
  // Step 2: Harvest Details
  quantity: number;
  unit: 'quintals' | 'tonnes' | 'kg';
  harvestDate: Date;
  expectedQuality: 'premium' | 'grade-a' | 'grade-b';
  storageLocation: 'home' | 'warehouse' | 'fpc';
  
  // Step 3: Farm Information
  fieldLocation: {
    name: string;
    coordinates: {
      latitude: number;
      longitude: number;
    };
    area: number;
    surveyNumber: string;
  };
  farmingMethod: 'organic' | 'traditional' | 'hybrid';
  irrigationType: 'canal' | 'borewell' | 'rainfed' | 'pond';
  soilType: 'alluvial' | 'black' | 'red' | 'laterite' | 'other';
  
  // Step 4: Input Usage
  fertilizers: Array<{
    name: string;
    quantity: number;
    unit: string;
    applicationDate: Date;
  }>;
  pesticides: Array<{
    name: string;
    quantity: number;
    unit: string;
    applicationDate: Date;
  }>;
  seeds: {
    variety: string;
    source: string;
    quantity: number;
    cost: number;
  };
  
  // Step 5: Cost & Investment
  totalInvestment: number;
  costs: {
    seeds: number;
    fertilizers: number;
    pesticides: number;
    labor: number;
    irrigation: number;
    others: number;
  };
  
  // Step 6: Documentation
  photos: string[];
  documents: string[];
  certifications: string[];
  notes: string;
}

interface CropVariety {
  name: string;
  season: string[];
  avgYield: number;
  marketPrice: number;
  duration: number; // days
}

function ProductRegistrationScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  
  const [currentStep, setCurrentStep] = useState(0);
  const [registrationData, setRegistrationData] = useState<Partial<ProductRegistrationData>>({});
  const [loading, setLoading] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);
  
  const scrollViewRef = useRef<ScrollView>(null);

  const steps = [
    { title: 'Crop Selection', subtitle: 'Choose crop type and variety' },
    { title: 'Harvest Details', subtitle: 'Quantity and harvest information' },
    { title: 'Farm Information', subtitle: 'Location and farming method' },
    { title: 'Input Usage', subtitle: 'Fertilizers, pesticides, seeds' },
    { title: 'Cost Analysis', subtitle: 'Investment and expense breakdown' },
    { title: 'Documentation', subtitle: 'Photos and certificates' },
  ];

  const cropTypes = {
    rice: {
      varieties: [
        { name: 'Basmati', season: ['kharif'], avgYield: 20, marketPrice: 3200, duration: 120 },
        { name: 'Sona Masuri', season: ['kharif'], avgYield: 22, marketPrice: 2800, duration: 110 },
        { name: 'Swarna', season: ['kharif'], avgYield: 25, marketPrice: 2600, duration: 125 },
        { name: 'IR64', season: ['kharif'], avgYield: 28, marketPrice: 2400, duration: 115 },
      ],
    },
    wheat: {
      varieties: [
        { name: 'HD2967', season: ['rabi'], avgYield: 18, marketPrice: 2750, duration: 140 },
        { name: 'PBW343', season: ['rabi'], avgYield: 20, marketPrice: 2650, duration: 135 },
        { name: 'DBW17', season: ['rabi'], avgYield: 19, marketPrice: 2700, duration: 142 },
      ],
    },
    maize: {
      varieties: [
        { name: 'Pioneer', season: ['kharif', 'rabi'], avgYield: 15, marketPrice: 2100, duration: 90 },
        { name: 'NK6240', season: ['kharif'], avgYield: 16, marketPrice: 2050, duration: 95 },
      ],
    },
    pulses: {
      varieties: [
        { name: 'Arhar', season: ['kharif'], avgYield: 8, marketPrice: 8500, duration: 180 },
        { name: 'Moong', season: ['kharif', 'summer'], avgYield: 6, marketPrice: 7200, duration: 75 },
        { name: 'Urad', season: ['kharif'], avgYield: 5, marketPrice: 9800, duration: 85 },
      ],
    },
  };

  const generateBatchId = () => {
    const crop = registrationData.cropType?.toUpperCase().substring(0, 2) || 'CR';
    const date = new Date().toISOString().substring(0, 10).replace(/-/g, '');
    const random = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `BATCH_${crop}_${date}_${random}`;
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
      scrollViewRef.current?.scrollTo({ y: 0, animated: true });
    } else {
      handleSubmitRegistration();
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      scrollViewRef.current?.scrollTo({ y: 0, animated: true });
    }
  };

  const updateData = (stepData: Partial<ProductRegistrationData>) => {
    setRegistrationData(prev => ({ ...prev, ...stepData }));
  };

  const getCurrentLocation = async () => {
    try {
      setLoading(true);
      Alert.alert('Location Access', 'This feature requires location permissions. For demo purposes, using default coordinates.');
      
      const fieldLocation = {
        name: 'Demo Farm Location',
        coordinates: {
          latitude: 20.2961,
          longitude: 85.8245,
        },
        area: registrationData.fieldLocation?.area || 0,
        surveyNumber: registrationData.fieldLocation?.surveyNumber || '',
      };

      updateData({ fieldLocation });
      Alert.alert('Location Set', `Coordinates: ${fieldLocation.coordinates.latitude.toFixed(6)}, ${fieldLocation.coordinates.longitude.toFixed(6)}`);
    } catch (error) {
      Alert.alert('Error', 'Failed to get location');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitRegistration = async () => {
    setLoading(true);
    
    try {
      // Generate unique batch ID
      const batchId = generateBatchId();
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      Alert.alert(
        'Product Registered Successfully!',
        `Batch ID: ${batchId}\n\nYour product has been registered and is ready for quality assessment and market listing.`,
        [
          {
            text: 'View Dashboard',
            onPress: () => {
              // Navigate to dashboard or product list
            }
          },
          {
            text: 'Add Another Product',
            onPress: () => {
              setCurrentStep(0);
              setRegistrationData({});
              scrollViewRef.current?.scrollTo({ y: 0, animated: true });
            }
          }
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to register product. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const renderProgressBar = () => (
    <View style={[styles.progressContainer, { borderBottomColor: colors.border }]}>
      <View style={styles.progressInfo}>
        <Text style={[styles.stepCounter, { color: colors.text }]}>
          Step {currentStep + 1} of {steps.length}
        </Text>
        <Text style={[styles.stepTitle, { color: colors.text }]}>
          {steps[currentStep].title}
        </Text>
        <Text style={[styles.stepSubtitle, { color: colors.tabIconDefault }]}>
          {steps[currentStep].subtitle}
        </Text>
      </View>
      
      <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
        <View
          style={[
            styles.progressFill,
            {
              backgroundColor: colors.success,
              width: `${((currentStep + 1) / steps.length) * 100}%`,
            },
          ]}
        />
      </View>
    </View>
  );

  const renderStepIndicator = () => (
    <View style={styles.stepIndicator}>
      {steps.map((_, index) => (
        <View key={index} style={styles.stepDot}>
          <View
            style={[
              styles.dot,
              {
                backgroundColor: index <= currentStep ? colors.success : colors.border,
              },
            ]}
          >
            {index < currentStep && (
              <IconSymbol name="checkmark" size={12} color="#FFFFFF" />
            )}
          </View>
          {index < steps.length - 1 && (
            <View
              style={[
                styles.connector,
                {
                  backgroundColor: index < currentStep ? colors.success : colors.border,
                },
              ]}
            />
          )}
        </View>
      ))}
    </View>
  );

  const renderCropSelection = () => (
    <View style={styles.stepContent}>
      <Text style={[styles.fieldLabel, { color: colors.text }]}>Select Crop Type</Text>
      
      <View style={styles.cropGrid}>
        {Object.keys(cropTypes).map((crop) => (
          <TouchableOpacity
            key={crop}
            style={[
              styles.cropCard,
              {
                backgroundColor: registrationData.cropType === crop ? colors.success + '20' : colors.cardBackground,
                borderColor: registrationData.cropType === crop ? colors.success : colors.border,
              },
            ]}
            onPress={() => updateData({ cropType: crop, variety: '' })}
          >
            <IconSymbol 
              name={crop === 'rice' ? 'leaf.fill' : crop === 'wheat' ? 'sparkles' : crop === 'maize' ? 'star.fill' : 'circle.fill'} 
              size={32} 
              color={registrationData.cropType === crop ? colors.success : colors.tabIconDefault}
            />
            <Text style={[
              styles.cropName,
              { 
                color: registrationData.cropType === crop ? colors.success : colors.text,
                fontWeight: registrationData.cropType === crop ? '600' : '400'
              }
            ]}>
              {crop.charAt(0).toUpperCase() + crop.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {registrationData.cropType && (
        <View style={styles.varietySection}>
          <Text style={[styles.fieldLabel, { color: colors.text }]}>Select Variety</Text>
          
          <View style={[styles.pickerContainer, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
            <Text style={[styles.pickerText, { color: colors.text }]}>
              {registrationData.variety || 'Choose variety...'}
            </Text>
            <TouchableOpacity
              style={styles.pickerButton}
              onPress={() => {
                // Show variety picker modal
                Alert.alert(
                  'Select Variety',
                  'Choose from available varieties',
                  cropTypes[registrationData.cropType as keyof typeof cropTypes]?.varieties.map((variety) => ({
                    text: variety.name,
                    onPress: () => updateData({ variety: variety.name })
                  })) || []
                );
              }}
            >
              <IconSymbol name="chevron.down" size={16} color={colors.tabIconDefault} />
            </TouchableOpacity>
          </View>

          {registrationData.variety && (
            <View style={[styles.varietyInfo, { backgroundColor: colors.success + '10', borderColor: colors.success + '30' }]}>
              {(() => {
                const selectedVariety = cropTypes[registrationData.cropType as keyof typeof cropTypes]?.varieties.find(
                  v => v.name === registrationData.variety
                );
                return selectedVariety ? (
                  <>
                    <Text style={[styles.varietyInfoText, { color: colors.text }]}>
                      Expected Yield: {selectedVariety.avgYield} quintals/acre
                    </Text>
                    <Text style={[styles.varietyInfoText, { color: colors.text }]}>
                      Market Price: ₹{selectedVariety.marketPrice}/quintal
                    </Text>
                    <Text style={[styles.varietyInfoText, { color: colors.text }]}>
                      Duration: {selectedVariety.duration} days
                    </Text>
                  </>
                ) : null;
              })()}
            </View>
          )}
        </View>
      )}
    </View>
  );

  const renderNavigationButtons = () => (
    <View style={styles.navigationContainer}>
      {currentStep > 0 && (
        <TouchableOpacity
          style={[styles.navButton, styles.prevButton, { borderColor: colors.border }]}
          onPress={prevStep}
        >
          <IconSymbol name="chevron.left" size={20} color={colors.text} />
          <Text style={[styles.navButtonText, { color: colors.text }]}>Previous</Text>
        </TouchableOpacity>
      )}
      
      <TouchableOpacity
        style={[
          styles.navButton,
          styles.nextButton,
          { 
            backgroundColor: colors.success,
            flex: currentStep === 0 ? 1 : 0.6 
          }
        ]}
        onPress={nextStep}
        disabled={loading}
      >
        <Text style={styles.nextButtonText}>
          {currentStep === steps.length - 1 ? 'Register Product' : 'Next'}
        </Text>
        <IconSymbol name="chevron.right" size={20} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {renderProgressBar()}
      
      <ScrollView
        ref={scrollViewRef}
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {renderStepIndicator()}
        
        {currentStep === 0 && renderCropSelection()}
        {/* Additional steps would be implemented here */}
        
        <View style={{ height: 100 }} />
      </ScrollView>
      
      {renderNavigationButtons()}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  progressContainer: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
  },
  progressInfo: {
    marginBottom: Spacing.sm,
  },
  stepCounter: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.medium,
  },
  stepTitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semibold,
    marginVertical: Spacing.xs,
  },
  stepSubtitle: {
    fontSize: Typography.fontSize.sm,
  },
  progressBar: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  scrollView: {
    flex: 1,
  },
  stepIndicator: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.lg,
  },
  stepDot: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  connector: {
    width: 30,
    height: 2,
    marginHorizontal: Spacing.xs,
  },
  stepContent: {
    padding: Spacing.lg,
  },
  fieldLabel: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.medium,
    marginBottom: Spacing.md,
  },
  cropGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  cropCard: {
    width: (screenWidth - Spacing.lg * 2 - Spacing.md) / 2,
    padding: Spacing.lg,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    ...Shadows.sm,
  },
  cropName: {
    fontSize: Typography.fontSize.md,
    marginTop: Spacing.sm,
    textAlign: 'center',
  },
  varietySection: {
    marginTop: Spacing.lg,
  },
  pickerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    marginBottom: Spacing.md,
  },
  pickerText: {
    fontSize: Typography.fontSize.md,
    flex: 1,
  },
  pickerButton: {
    padding: Spacing.xs,
  },
  varietyInfo: {
    padding: Spacing.md,
    borderRadius: 8,
    borderWidth: 1,
  },
  varietyInfoText: {
    fontSize: Typography.fontSize.sm,
    marginBottom: Spacing.xs,
  },
  navigationContainer: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    gap: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: 8,
    gap: Spacing.xs,
  },
  prevButton: {
    borderWidth: 1,
    flex: 0.4,
  },
  nextButton: {
    ...Shadows.md,
  },
  navButtonText: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.medium,
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.semibold,
  },
});

export default ProductRegistrationScreen;