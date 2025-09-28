/**
 * Aadhaar Verification Screen with OTP Integration
 * Implements the secure verification flow as described in the specification
 */

import { IconSymbol } from '@/components/ui/IconSymbol';
import { Colors } from '@/constants/Colors';
import { Shadows, Spacing, Typography } from '@/constants/Design';
import { useColorScheme } from '@/hooks/useColorScheme';
import React, { useEffect, useRef, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Keyboard,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

interface AadhaarVerificationProps {
  data: any;
  onUpdate: (data: any) => void;
  onNext: () => void;
  loading: boolean;
  setLoading: (loading: boolean) => void;
}

interface AadhaarData {
  aadhaarNumber: string;
  otpCode: string;
  otpVerified: boolean;
  mobileNumber?: string;
  fullName?: string;
  address?: {
    house: string;
    village: string;
    district: string;
    state: string;
    pincode: string;
  };
}

export const AadhaarVerificationScreen: React.FC<AadhaarVerificationProps> = ({
  data,
  onUpdate,
  onNext,
  loading,
  setLoading,
}) => {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  
  const [aadhaarNumber, setAadhaarNumber] = useState(data.aadhaarNumber || '');
  const [otpCode, setOtpCode] = useState(data.otpCode || '');
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(data.otpVerified || false);
  const [countdown, setCountdown] = useState(0);
  const [attempts, setAttempts] = useState(0);
  
  const aadhaarInputRef = useRef<TextInput>(null);
  const otpInputRefs = useRef<(TextInput | null)[]>([]);

  // Countdown timer for OTP resend
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [countdown]);

  const validateAadhaar = (number: string): boolean => {
    // Aadhaar number validation (12 digits, no sequential/repeated patterns)
    if (!/^\d{12}$/.test(number)) return false;
    
    // Check for obvious invalid patterns
    const invalidPatterns = [
      '000000000000',
      '111111111111',
      '222222222222',
      '333333333333',
      '444444444444',
      '555555555555',
      '666666666666',
      '777777777777',
      '888888888888',
      '999999999999',
      '123456789012',
      '987654321098',
    ];
    
    if (invalidPatterns.includes(number)) return false;
    
    // Check for sequential numbers
    let isSequential = true;
    for (let i = 1; i < number.length; i++) {
      if (parseInt(number[i]) !== parseInt(number[i-1]) + 1) {
        isSequential = false;
        break;
      }
    }
    if (isSequential) return false;

    return true;
  };

  const formatAadhaarNumber = (text: string): string => {
    // Remove all non-digits
    const digitsOnly = text.replace(/\D/g, '');
    
    // Limit to 12 digits
    const limited = digitsOnly.substring(0, 12);
    
    // Format as XXXX XXXX XXXX
    if (limited.length <= 4) return limited;
    if (limited.length <= 8) return `${limited.slice(0, 4)} ${limited.slice(4)}`;
    return `${limited.slice(0, 4)} ${limited.slice(4, 8)} ${limited.slice(8)}`;
  };

  const sendOTP = async () => {
    if (!validateAadhaar(aadhaarNumber.replace(/\s/g, ''))) {
      Alert.alert('Invalid Aadhaar', 'Please enter a valid 12-digit Aadhaar number');
      return;
    }

    if (attempts >= 3) {
      Alert.alert(
        'Too Many Attempts',
        'You have exceeded the maximum number of OTP attempts. Please try again after 24 hours.'
      );
      return;
    }

    setLoading(true);
    
    try {
      // Simulate API call to Aadhaar verification service
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock response - in real implementation, this would call UIDAI API
      const mockResponse = {
        success: true,
        message: 'OTP sent successfully to your registered mobile number',
        maskedMobile: 'XXXXXXX789',
        transactionId: 'TXN_' + Date.now(),
      };

      if (mockResponse.success) {
        setOtpSent(true);
        setCountdown(60); // 60 seconds countdown
        setAttempts(prev => prev + 1);
        
        Alert.alert(
          'OTP Sent',
          `OTP has been sent to your registered mobile number ${mockResponse.maskedMobile}`
        );
        
        // Focus on first OTP input
        setTimeout(() => {
          otpInputRefs.current[0]?.focus();
        }, 500);
      } else {
        Alert.alert('Error', 'Failed to send OTP. Please try again.');
      }
    } catch (error) {
      Alert.alert('Error', 'Network error. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  const verifyOTP = async () => {
    if (otpCode.length !== 6) {
      Alert.alert('Invalid OTP', 'Please enter the complete 6-digit OTP');
      return;
    }

    setLoading(true);
    
    try {
      // Simulate API call to verify OTP
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock verification response with Aadhaar data
      const mockVerificationResponse = {
        success: true,
        verified: true,
        aadhaarData: {
          name: 'Raj Kumar Singh',
          dateOfBirth: '15/08/1985',
          gender: 'Male',
          address: {
            house: 'S/O Ramesh Singh',
            village: 'Balasore Village',
            district: 'Balasore',
            state: 'Odisha',
            pincode: '756001',
          },
          mobileNumber: '9876543789',
          email: '',
        },
      };

      if (mockVerificationResponse.success && mockVerificationResponse.verified) {
        setOtpVerified(true);
        
        // Update registration data with Aadhaar information
        const updatedData = {
          aadhaarNumber: aadhaarNumber.replace(/\s/g, ''),
          otpCode,
          otpVerified: true,
          fullName: mockVerificationResponse.aadhaarData.name,
          dateOfBirth: mockVerificationResponse.aadhaarData.dateOfBirth,
          gender: mockVerificationResponse.aadhaarData.gender.toLowerCase(),
          mobileNumber: mockVerificationResponse.aadhaarData.mobileNumber,
          address: mockVerificationResponse.aadhaarData.address,
        };
        
        onUpdate(updatedData);
        
        Alert.alert(
          'Verification Successful',
          'Your Aadhaar has been verified successfully!',
          [{ text: 'Continue', onPress: onNext }]
        );
      } else {
        Alert.alert('Verification Failed', 'Invalid OTP. Please try again.');
        setOtpCode('');
        // Clear OTP inputs
        otpInputRefs.current.forEach(ref => ref?.clear());
        otpInputRefs.current[0]?.focus();
      }
    } catch (error) {
      Alert.alert('Error', 'Verification failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (text: string, index: number) => {
    // Update OTP code
    const newOtp = otpCode.split('');
    newOtp[index] = text;
    setOtpCode(newOtp.join(''));
    
    // Auto-focus next input
    if (text && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
    
    // Auto-verify when all digits are entered
    if (newOtp.join('').length === 6) {
      Keyboard.dismiss();
    }
  };

  const handleOtpKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otpCode[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  if (otpVerified) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={[styles.successContainer, { backgroundColor: '#10B981' }]}>
          <IconSymbol name="checkmark.circle.fill" size={80} color="#FFFFFF" />
          <Text style={styles.successTitle}>Verification Complete!</Text>
          <Text style={styles.successSubtitle}>
            Your Aadhaar has been successfully verified
          </Text>
        </View>
        
        <View style={styles.verifiedInfo}>
          <Text style={[styles.infoLabel, { color: colors.tabIconDefault }]}>
            Verified Name:
          </Text>
          <Text style={[styles.infoValue, { color: colors.text }]}>
            {data.fullName}
          </Text>
          
          <Text style={[styles.infoLabel, { color: colors.tabIconDefault }]}>
            Mobile Number:
          </Text>
          <Text style={[styles.infoValue, { color: colors.text }]}>
            {data.mobileNumber}
          </Text>
        </View>
        
        <TouchableOpacity
          style={[styles.continueButton, { backgroundColor: colors.success }]}
          onPress={onNext}
        >
          <Text style={styles.continueButtonText}>Continue to Next Step</Text>
          <IconSymbol name="arrow.right" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {!otpSent ? (
        // Aadhaar Number Input
        <View style={styles.inputSection}>
          <View style={styles.inputHeader}>
            <IconSymbol name="person.text.rectangle.fill" size={48} color="#10B981" />
            <Text style={[styles.inputTitle, { color: colors.text }]}>
              Enter Aadhaar Number
            </Text>
            <Text style={[styles.inputSubtitle, { color: colors.tabIconDefault }]}>
              We'll send an OTP to your registered mobile number
            </Text>
          </View>
          
          <View style={styles.aadhaarInputContainer}>
            <TextInput
              ref={aadhaarInputRef}
              style={[styles.aadhaarInput, { 
                borderColor: colors.border, 
                color: colors.text,
                backgroundColor: colors.cardBackground 
              }]}
              value={aadhaarNumber}
              onChangeText={(text) => setAadhaarNumber(formatAadhaarNumber(text))}
              placeholder="XXXX XXXX XXXX"
              placeholderTextColor={colors.tabIconDefault}
              keyboardType="numeric"
              maxLength={14} // Including spaces
              autoFocus
              textAlign="center"
            />

          </View>
          
          <View style={styles.securityNote}>
            <IconSymbol name="lock.shield.fill" size={20} color="#10B981" />
            <Text style={[styles.securityText, { color: colors.tabIconDefault }]}>
              Your Aadhaar information is secure and encrypted
            </Text>
          </View>
          
          <TouchableOpacity
            style={[
              styles.sendOtpButton,
              { 
                backgroundColor: aadhaarNumber.replace(/\s/g, '').length === 12 
                  ? '#10B981' 
                  : colors.border 
              }
            ]}
            onPress={sendOTP}
            disabled={aadhaarNumber.replace(/\s/g, '').length !== 12 || loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" size="small" />
            ) : (
              <>
                <Text style={styles.sendOtpButtonText}>Send OTP</Text>
                <IconSymbol name="paperplane.fill" size={20} color="#FFFFFF" />
              </>
            )}
          </TouchableOpacity>
        </View>
      ) : (
        // OTP Verification
        <View style={styles.inputSection}>
          <View style={styles.inputHeader}>
            <IconSymbol name="message.fill" size={48} color="#10B981" />
            <Text style={[styles.inputTitle, { color: colors.text }]}>
              Enter OTP
            </Text>
            <Text style={[styles.inputSubtitle, { color: colors.tabIconDefault }]}>
              Enter the 6-digit code sent to your mobile
            </Text>
          </View>
          
          <View style={styles.otpContainer}>
            {[0, 1, 2, 3, 4, 5].map((index) => (
              <TextInput
                key={index}
                ref={(ref) => { otpInputRefs.current[index] = ref; }}
                style={[styles.otpInput, { 
                  borderColor: otpCode[index] ? '#10B981' : colors.border,
                  backgroundColor: colors.cardBackground,
                  color: colors.text 
                }]}
                value={otpCode[index] || ''}
                onChangeText={(text) => handleOtpChange(text.replace(/[^0-9]/g, ''), index)}
                onKeyPress={(e) => handleOtpKeyPress(e, index)}
                keyboardType="numeric"
                maxLength={1}
                textAlign="center"
                selectTextOnFocus
              />
            ))}
          </View>
          
          <View style={styles.otpActions}>
            <TouchableOpacity
              style={[styles.resendButton, { opacity: countdown > 0 ? 0.5 : 1 }]}
              onPress={sendOTP}
              disabled={countdown > 0 || loading}
            >
              <Text style={[styles.resendText, { color: colors.success }]}>
                {countdown > 0 ? `Resend in ${countdown}s` : 'Resend OTP'}
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.changeNumberButton}
              onPress={() => {
                setOtpSent(false);
                setOtpCode('');
                setCountdown(0);
              }}
            >
              <Text style={[styles.changeNumberText, { color: colors.tabIconDefault }]}>
                Change Aadhaar Number
              </Text>
            </TouchableOpacity>
          </View>
          
          <TouchableOpacity
            style={[
              styles.verifyButton,
              { 
                backgroundColor: otpCode.length === 6 ? '#10B981' : colors.border 
              }
            ]}
            onPress={verifyOTP}
            disabled={otpCode.length !== 6 || loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" size="small" />
            ) : (
              <>
                <Text style={styles.verifyButtonText}>Verify & Continue</Text>
                <IconSymbol name="checkmark.circle.fill" size={20} color="#FFFFFF" />
              </>
            )}
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: Spacing.lg,
  },
  inputSection: {
    flex: 1,
  },
  inputHeader: {
    alignItems: 'center',
    marginBottom: Spacing.xxxl,
  },
  inputTitle: {
    fontSize: Typography.fontSize.xxl,
    fontWeight: Typography.fontWeight.bold,
    marginTop: Spacing.md,
    marginBottom: Spacing.xs,
  },
  inputSubtitle: {
    fontSize: Typography.fontSize.md,
    textAlign: 'center',
    lineHeight: 22,
  },
  aadhaarInputContainer: {
    marginBottom: Spacing.xl,
  },
  aadhaarInput: {
    borderWidth: 2,
    borderRadius: 12,
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.md,
    fontSize: 20,
    fontWeight: Typography.fontWeight.semibold,
    letterSpacing: 2,
    ...Shadows.sm,
  },
  securityNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
    marginBottom: Spacing.xxxl,
  },
  securityText: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.medium,
  },
  sendOtpButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.lg,
    borderRadius: 12,
    gap: Spacing.sm,
    ...Shadows.md,
  },
  sendOtpButtonText: {
    color: '#FFFFFF',
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semibold,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.xl,
    paddingHorizontal: Spacing.md,
  },
  otpInput: {
    width: 45,
    height: 55,
    borderWidth: 2,
    borderRadius: 12,
    fontSize: 24,
    fontWeight: Typography.fontWeight.bold,
    ...Shadows.sm,
  },
  otpActions: {
    alignItems: 'center',
    gap: Spacing.md,
    marginBottom: Spacing.xxxl,
  },
  resendButton: {
    paddingVertical: Spacing.sm,
  },
  resendText: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.semibold,
  },
  changeNumberButton: {
    paddingVertical: Spacing.sm,
  },
  changeNumberText: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.medium,
  },
  verifyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.lg,
    borderRadius: 12,
    gap: Spacing.sm,
    ...Shadows.md,
  },
  verifyButtonText: {
    color: '#FFFFFF',
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semibold,
  },
  successContainer: {
    alignItems: 'center',
    paddingVertical: Spacing.xxxl,
    borderRadius: 20,
    marginBottom: Spacing.xl,
  },
  successTitle: {
    fontSize: Typography.fontSize.xxl,
    fontWeight: Typography.fontWeight.bold,
    color: '#FFFFFF',
    marginTop: Spacing.md,
  },
  successSubtitle: {
    fontSize: Typography.fontSize.md,
    color: '#FFFFFF',
    opacity: 0.9,
    marginTop: Spacing.xs,
    textAlign: 'center',
  },
  verifiedInfo: {
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    padding: Spacing.lg,
    borderRadius: 12,
    marginBottom: Spacing.xl,
  },
  infoLabel: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.medium,
    marginBottom: Spacing.xs,
  },
  infoValue: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.semibold,
    marginBottom: Spacing.md,
  },
  continueButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.lg,
    borderRadius: 12,
    gap: Spacing.sm,
    ...Shadows.md,
  },
  continueButtonText: {
    color: '#FFFFFF',
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semibold,
  },
});

export default AadhaarVerificationScreen;