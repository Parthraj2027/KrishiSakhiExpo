import AppButton from "@/components/ui/AppButton";
import Card from "@/components/ui/Card";
import { IconSymbol } from "@/components/ui/IconSymbol";
import Input from "@/components/ui/Input";
import AppText from "@/components/ui/Text";
import { Colors } from "@/constants/Colors";
import { LANGUAGES, LANGUAGE_OPTIONS } from "@/constants/Languages";
import { useColorScheme } from "@/hooks/useColorScheme";
import { LoginCredentials, RegisterData, User } from "@/types/auth";
import React, { useState } from "react";
import {
    Alert,
    Dimensions,
    Modal,
    Platform,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from "react-native";
// import { useAuth } from "@/contexts/AuthContext";

const { height } = Dimensions.get('window');

interface AuthScreenProps {
  onAuthSuccess?: (user: User) => void;
}

export default function AuthScreen({ onAuthSuccess }: AuthScreenProps) {
  // Mock auth state for development
  const user = null;
  const loading = false;
  
  const [currentLanguage, setCurrentLanguage] = useState<'en' | 'hi' | 'or' | 'bn'>('en');
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'otp'>('login');
  const [loginMethod, setLoginMethod] = useState<'email' | 'phone' | 'aadhaar'>('email');
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  
  // Form states
  const [loginData, setLoginData] = useState<LoginCredentials>({
    email: '',
    phone: '',
    aadhaarNumber: '',
    password: '',
    otp: '',
  });
  
  const [registerData, setRegisterData] = useState<RegisterData>({
    name: '',
    email: '',
    phone: '',
    aadhaarNumber: '',
    password: '',
    role: 'farmer',
    language: 'en',
    location: {
      state: '',
      district: '',
      village: '',
    },
  });
  
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [otpTimer, setOtpTimer] = useState(0);
  
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const strings = LANGUAGES[currentLanguage];
  
  // Validation functions
  const validateAadhaar = (aadhaar: string): boolean => {
    return /^[2-9]{1}[0-9]{3}\s[0-9]{4}\s[0-9]{4}$/.test(aadhaar) || /^[2-9]{1}[0-9]{11}$/.test(aadhaar);
  };
  
  const validatePhone = (phone: string): boolean => {
    return /^[6-9]\d{9}$/.test(phone);
  };
  
  const validateEmail = (email: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };
  
  // Mock authentication functions
  const handleLogin = async () => {
    setErrors({});
    
    // Validation
    const newErrors: { [key: string]: string } = {};
    
    if (loginMethod === 'email' && !validateEmail(loginData.email || '')) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (loginMethod === 'phone' && !validatePhone(loginData.phone || '')) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    
    if (loginMethod === 'aadhaar' && !validateAadhaar(loginData.aadhaarNumber || '')) {
      newErrors.aadhaar = 'Please enter a valid Aadhaar number';
    }
    
    if (!loginData.password) {
      newErrors.password = 'Password is required';
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    // Mock successful login
    Alert.alert(strings.success, 'Login successful!');
    
    // Create mock user
    const mockUser: User = {
      id: 'mock-user-1',
      email: loginData.email || 'farmer@example.com',
      name: 'Demo Farmer',
      role: 'farmer',
      phone: loginData.phone,
      aadhaarNumber: loginData.aadhaarNumber,
      isVerified: true,
      language: currentLanguage,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    onAuthSuccess?.(mockUser);
  };
  
  const handleBiometricAuth = async () => {
    // Mock biometric authentication
    Alert.alert(strings.success, 'Biometric authentication successful!');
    
    const mockUser: User = {
      id: 'mock-user-1',
      email: 'farmer@example.com',
      name: 'Demo Farmer',
      role: 'farmer',
      isVerified: true,
      language: currentLanguage,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    onAuthSuccess?.(mockUser);
  };
  
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Language Selector */}
        <View style={styles.languageContainer}>
          <TouchableOpacity
            style={[styles.languageButton, { backgroundColor: colors.cardBackground }]}
            onPress={() => setShowLanguageModal(true)}
          >
            <IconSymbol name="globe" size={20} color={colors.icon} />
            <AppText variant="body2" color="textSecondary" style={{ marginLeft: 8 }}>
              {LANGUAGE_OPTIONS.find(lang => lang.value === currentLanguage)?.label}
            </AppText>
          </TouchableOpacity>
        </View>
        
        <Card style={styles.authCard}>
          <AppText variant="h2" align="center" style={{ marginBottom: 8 }}>
            {strings.welcome}
          </AppText>
          <AppText variant="body1" color="textSecondary" align="center" style={{ marginBottom: 32 }}>
            {strings.login}
          </AppText>
          
          {/* Login Method Selector */}
          <View style={styles.methodSelector}>
            {(['email', 'phone', 'aadhaar'] as const).map((method) => (
              <TouchableOpacity
                key={method}
                style={[
                  styles.methodButton,
                  {
                    backgroundColor: loginMethod === method ? colors.primary : colors.cardBackground,
                    borderColor: colors.cardBorder,
                  }
                ]}
                onPress={() => setLoginMethod(method)}
              >
                <AppText
                  variant="body2"
                  style={{
                    color: loginMethod === method ? 'white' : colors.textSecondary
                  }}
                >
                  {method === 'email' ? strings.email :
                   method === 'phone' ? strings.phoneNumber :
                   strings.aadhaarNumber}
                </AppText>
              </TouchableOpacity>
            ))}
          </View>
          
          {/* Login Input */}
          {loginMethod === 'email' && (
            <Input
              label={strings.email}
              value={loginData.email}
              onChangeText={(text) => setLoginData({...loginData, email: text})}
              keyboardType="email-address"
              autoCapitalize="none"
              error={errors.email}
              leftIcon={<IconSymbol name="envelope" size={20} color={colors.icon} />}
            />
          )}
          
          {loginMethod === 'phone' && (
            <Input
              label={strings.phoneNumber}
              value={loginData.phone}
              onChangeText={(text) => setLoginData({...loginData, phone: text})}
              keyboardType="phone-pad"
              error={errors.phone}
              leftIcon={<IconSymbol name="phone" size={20} color={colors.icon} />}
            />
          )}
          
          {loginMethod === 'aadhaar' && (
            <Input
              label={strings.aadhaarNumber}
              value={loginData.aadhaarNumber}
              onChangeText={(text) => setLoginData({...loginData, aadhaarNumber: text})}
              keyboardType="number-pad"
              error={errors.aadhaar}
              leftIcon={<IconSymbol name="creditcard" size={20} color={colors.icon} />}
            />
          )}
          
          <Input
            label={strings.password}
            value={loginData.password}
            onChangeText={(text) => setLoginData({...loginData, password: text})}
            secureTextEntry
            error={errors.password}
            leftIcon={<IconSymbol name="lock" size={20} color={colors.icon} />}
          />
          
          <AppButton
            title={strings.signIn}
            onPress={handleLogin}
            loading={loading}
            style={{ marginTop: 8 }}
          />
          
          {/* Biometric Login */}
          {Platform.OS !== 'web' && (
            <AppButton
              title={strings.useFingerprint}
              variant="outline"
              onPress={handleBiometricAuth}
              style={{ marginTop: 16 }}
            />
          )}
          
          <TouchableOpacity
            onPress={() => setAuthMode('register')}
            style={{ marginTop: 24 }}
          >
            <AppText variant="body2" color="primary" align="center">
              {strings.createAccount}
            </AppText>
          </TouchableOpacity>
        </Card>
        
        {/* Language Selection Modal */}
        <Modal
          visible={showLanguageModal}
          transparent
          animationType="slide"
          onRequestClose={() => setShowLanguageModal(false)}
        >
          <View style={styles.modalOverlay}>
            <Card style={styles.languageModal}>
              <AppText variant="h3" style={{ marginBottom: 24 }}>
                {strings.language}
              </AppText>
              
              {LANGUAGE_OPTIONS.map((lang) => (
                <TouchableOpacity
                  key={lang.value}
                  style={[
                    styles.languageOption,
                    {
                      backgroundColor: currentLanguage === lang.value ? colors.primaryLight : 'transparent'
                    }
                  ]}
                  onPress={() => {
                    setCurrentLanguage(lang.value as 'en' | 'hi' | 'or' | 'bn');
                    setShowLanguageModal(false);
                  }}
                >
                  <AppText
                    variant="body1"
                    color={currentLanguage === lang.value ? 'primary' : 'text'}
                  >
                    {lang.label}
                  </AppText>
                  {currentLanguage === lang.value && (
                    <IconSymbol name="checkmark" size={20} color={colors.primary} />
                  )}
                </TouchableOpacity>
              ))}
              
              <AppButton
                title="Close"
                variant="outline"
                onPress={() => setShowLanguageModal(false)}
                style={{ marginTop: 16 }}
              />
            </Card>
          </View>
        </Modal>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb",
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  languageContainer: {
    alignItems: 'flex-end',
    marginBottom: 24,
  },
  languageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  authCard: {
    padding: 32,
  },
  methodSelector: {
    flexDirection: 'row',
    marginBottom: 24,
    borderRadius: 8,
    overflow: 'hidden',
  },
  methodButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    borderWidth: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  languageModal: {
    maxHeight: height * 0.6,
  },
  languageOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 8,
  },
});
