/**
 * PHASE 1: Complete Farmer Onboarding Flow
 * Comprehensive step-by-step registration with Aadhaar integration
 */

import { IconSymbol } from '@/components/ui/IconSymbol';
import { Colors } from '@/constants/Colors';
import { Shadows, Spacing, Typography } from '@/constants/Design';
import { useColorScheme } from '@/hooks/useColorScheme';
import React, { useState } from 'react';
import {
    Dimensions,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

export interface OnboardingStep {
  id: string;
  title: string;
  subtitle: string;
  component: React.ComponentType<any>;
  completed: boolean;
}

export interface FarmerRegistrationData {
  // Step 1: Aadhaar Verification
  aadhaarNumber: string;
  otpCode: string;
  otpVerified: boolean;
  
  // Step 2: Profile Photo
  profilePhoto?: string;
  
  // Step 3: Personal Information
  fullName: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  mobileNumber: string;
  alternateNumber?: string;
  email?: string;
  address: {
    house: string;
    village: string;
    block: string;
    district: string;
    state: string;
    pincode: string;
  };
  language: 'odia' | 'hindi' | 'english';
  
  // Step 4: Farm Information
  farmDetails: {
    surveyNumbers: string[];
    totalArea: number;
    areaUnit: 'acres' | 'hectares';
    primaryCrops: string[];
    farmingType: 'organic' | 'traditional' | 'hybrid';
    irrigationType: 'canal' | 'borewell' | 'rainfd' | 'pond';
    soilType: 'alluvial' | 'black' | 'red' | 'laterite' | 'other';
    coordinates: {
      latitude: number;
      longitude: number;
    };
  };
  
  // Step 5: Bank Details
  bankAccount: {
    accountNumber: string;
    ifscCode: string;
    bankName: string;
    branchName: string;
    accountHolderName: string;
    accountType: 'savings' | 'current';
  };
  
  // Step 6: Security Setup
  security: {
    password: string;
    biometricEnabled: boolean;
    securityQuestion: string;
    securityAnswer: string;
  };
}

interface OnboardingFlowProps {
  onComplete: (data: FarmerRegistrationData) => void;
  onSkip?: () => void;
}

export const OnboardingFlow: React.FC<OnboardingFlowProps> = ({
  onComplete,
  onSkip,
}) => {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  
  const [currentStep, setCurrentStep] = useState(0);
  const [registrationData, setRegistrationData] = useState<Partial<FarmerRegistrationData>>({});
  const [loading, setLoading] = useState(false);

  const steps: OnboardingStep[] = [
    {
      id: 'welcome',
      title: 'Welcome to KrishiSakhi',
      subtitle: 'Your smart farming companion',
      component: WelcomeScreen,
      completed: false,
    },
    {
      id: 'aadhaar',
      title: 'Aadhaar Verification',
      subtitle: 'Verify your identity',
      component: AadhaarVerificationScreen,
      completed: false,
    },
    {
      id: 'profile-photo',
      title: 'Profile Photo',
      subtitle: 'Take your profile picture',
      component: ProfilePhotoScreen,
      completed: false,
    },
    {
      id: 'personal-info',
      title: 'Personal Information',
      subtitle: 'Complete your profile',
      component: PersonalInfoScreen,
      completed: false,
    },
    {
      id: 'farm-details',
      title: 'Farm Information',
      subtitle: 'Tell us about your farm',
      component: FarmDetailsScreen,
      completed: false,
    },
    {
      id: 'bank-details',
      title: 'Bank Account',
      subtitle: 'Add payment details',
      component: BankDetailsScreen,
      completed: false,
    },
    {
      id: 'security',
      title: 'Security Setup',
      subtitle: 'Secure your account',
      component: SecuritySetupScreen,
      completed: false,
    },
    {
      id: 'complete',
      title: 'Registration Complete',
      subtitle: 'Welcome to KrishiSakhi community',
      component: CompletionScreen,
      completed: false,
    },
  ];

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(registrationData as FarmerRegistrationData);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const updateData = (stepData: Partial<FarmerRegistrationData>) => {
    setRegistrationData(prev => ({ ...prev, ...stepData }));
  };

  const CurrentStepComponent = steps[currentStep].component;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Progress Header */}
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <View style={styles.progressContainer}>
          <Text style={[styles.stepCounter, { color: colors.text }]}>
            {currentStep + 1} of {steps.length}
          </Text>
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
        
        {currentStep > 0 && (
          <TouchableOpacity onPress={prevStep} style={styles.backButton}>
            <IconSymbol name="chevron.left" size={24} color={colors.text} />
          </TouchableOpacity>
        )}
      </View>

      {/* Step Content */}
      <View style={styles.content}>
        <Text style={[styles.stepTitle, { color: colors.text }]}>
          {steps[currentStep].title}
        </Text>
        <Text style={[styles.stepSubtitle, { color: colors.tabIconDefault }]}>
          {steps[currentStep].subtitle}
        </Text>
        
        <CurrentStepComponent
          data={registrationData}
          onUpdate={updateData}
          onNext={nextStep}
          onPrev={prevStep}
          loading={loading}
          setLoading={setLoading}
        />
      </View>

      {/* Skip Option (only on certain screens) */}
      {['profile-photo', 'bank-details'].includes(steps[currentStep].id) && onSkip && (
        <TouchableOpacity
          style={[styles.skipButton, { borderColor: colors.border }]}
          onPress={onSkip}
        >
          <Text style={[styles.skipText, { color: colors.tabIconDefault }]}>
            Skip for now
          </Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
};

// Individual Step Components (Basic structure - will expand each in separate files)

const WelcomeScreen: React.FC<any> = ({ onNext }) => {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  return (
    <View style={styles.stepContainer}>
      <View style={[styles.welcomeGradient, { backgroundColor: '#10B981' }]}>
        <IconSymbol name="leaf.fill" size={80} color="#FFFFFF" />
        <Text style={styles.welcomeTitle}>KrishiSakhi</Text>
        <Text style={styles.welcomeSubtitle}>Smart Farming Assistant</Text>
      </View>

      <View style={styles.welcomeContent}>
        <Text style={[styles.welcomeDescription, { color: colors.text }]}>
          Join thousands of farmers using technology to improve their farming practices, 
          increase yields, and connect with better markets.
        </Text>
        
        <View style={styles.featureList}>
          {[
            { icon: 'camera.fill' as const, text: 'AI Quality Assessment' },
            { icon: 'chart.line.uptrend.xyaxis' as const, text: 'Market Price Tracking' },
            { icon: 'building.columns.fill' as const, text: 'Government Schemes' },
            { icon: 'link' as const, text: 'Blockchain Certification' },
          ].map((feature, index) => (
            <View key={index} style={styles.featureItem}>
              <IconSymbol name={feature.icon} size={24} color="#10B981" />
              <Text style={[styles.featureText, { color: colors.text }]}>
                {feature.text}
              </Text>
            </View>
          ))}
        </View>
      </View>
      
      <TouchableOpacity
        style={[styles.primaryButton, { backgroundColor: '#10B981' }]}
        onPress={onNext}
      >
        <Text style={styles.primaryButtonText}>Get Started</Text>
        <IconSymbol name="arrow.right" size={20} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
};

const AadhaarVerificationScreen: React.FC<any> = ({ data, onUpdate, onNext }) => {
  // Implementation for Aadhaar verification with OTP
  return (
    <View style={styles.stepContainer}>
      <Text>Aadhaar Verification Screen</Text>
      {/* Detailed implementation will follow */}
    </View>
  );
};

const ProfilePhotoScreen: React.FC<any> = ({ data, onUpdate, onNext }) => {
  // Implementation for profile photo capture
  return (
    <View style={styles.stepContainer}>
      <Text>Profile Photo Screen</Text>
      {/* Detailed implementation will follow */}
    </View>
  );
};

const PersonalInfoScreen: React.FC<any> = ({ data, onUpdate, onNext }) => {
  // Implementation for personal information form
  return (
    <View style={styles.stepContainer}>
      <Text>Personal Info Screen</Text>
      {/* Detailed implementation will follow */}
    </View>
  );
};

const FarmDetailsScreen: React.FC<any> = ({ data, onUpdate, onNext }) => {
  // Implementation for farm details
  return (
    <View style={styles.stepContainer}>
      <Text>Farm Details Screen</Text>
      {/* Detailed implementation will follow */}
    </View>
  );
};

const BankDetailsScreen: React.FC<any> = ({ data, onUpdate, onNext }) => {
  // Implementation for bank account details
  return (
    <View style={styles.stepContainer}>
      <Text>Bank Details Screen</Text>
      {/* Detailed implementation will follow */}
    </View>
  );
};

const SecuritySetupScreen: React.FC<any> = ({ data, onUpdate, onNext }) => {
  // Implementation for security setup
  return (
    <View style={styles.stepContainer}>
      <Text>Security Setup Screen</Text>
      {/* Detailed implementation will follow */}
    </View>
  );
};

const CompletionScreen: React.FC<any> = ({ onNext }) => {
  // Implementation for completion celebration
  return (
    <View style={styles.stepContainer}>
      <Text>Registration Complete!</Text>
      {/* Detailed implementation will follow */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
  },
  progressContainer: {
    flex: 1,
    marginRight: Spacing.md,
  },
  stepCounter: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.medium,
    marginBottom: Spacing.xs,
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
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
  },
  stepTitle: {
    fontSize: Typography.fontSize.xxl,
    fontWeight: Typography.fontWeight.bold,
    marginBottom: Spacing.xs,
  },
  stepSubtitle: {
    fontSize: Typography.fontSize.md,
    marginBottom: Spacing.xl,
  },
  stepContainer: {
    flex: 1,
  },
  welcomeGradient: {
    alignItems: 'center',
    paddingVertical: Spacing.xxxl,
    borderRadius: 20,
    marginBottom: Spacing.xl,
  },
  welcomeTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: Spacing.md,
  },
  welcomeSubtitle: {
    fontSize: Typography.fontSize.lg,
    color: '#FFFFFF',
    opacity: 0.9,
    marginTop: Spacing.xs,
  },
  welcomeContent: {
    flex: 1,
  },
  welcomeDescription: {
    fontSize: Typography.fontSize.md,
    lineHeight: 24,
    marginBottom: Spacing.xl,
    textAlign: 'center',
  },
  featureList: {
    gap: Spacing.lg,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  featureText: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.medium,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.lg,
    borderRadius: 12,
    gap: Spacing.sm,
    ...Shadows.md,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semibold,
  },
  skipButton: {
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    margin: Spacing.lg,
    alignItems: 'center',
  },
  skipText: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.medium,
  },
});

export default OnboardingFlow;