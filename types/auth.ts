export interface User {
  id: string;
  email: string;
  phone?: string;
  aadhaarNumber?: string;
  name: string;
  role: 'farmer' | 'government_official' | 'auditor';
  profilePicture?: string;
  isVerified: boolean;
  language: 'en' | 'hi' | 'or' | 'bn'; // English, Hindi, Odia, Bengali
  location?: {
    state: string;
    district: string;
    village: string;
    coordinates?: {
      latitude: number;
      longitude: number;
    };
  };
  documents?: {
    aadhaarCard?: string;
    landRecords?: string[];
    certificates?: string[];
  };
  emergencyContacts?: {
    name: string;
    phone: string;
    relationship: string;
  }[];
  createdAt: string;
  updatedAt: string;
}

export interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

export interface LoginCredentials {
  email?: string;
  phone?: string;
  aadhaarNumber?: string;
  password?: string;
  otp?: string;
}

export interface RegisterData {
  name: string;
  email: string;
  phone: string;
  aadhaarNumber: string;
  password: string;
  role: 'farmer' | 'government_official' | 'auditor';
  language: 'en' | 'hi' | 'or' | 'bn';
  location: {
    state: string;
    district: string;
    village: string;
  };
}

// Language support
export interface LanguageStrings {
  welcome: string;
  login: string;
  register: string;
  aadhaarNumber: string;
  phoneNumber: string;
  email: string;
  password: string;
  otp: string;
  sendOtp: string;
  verifyOtp: string;
  name: string;
  role: string;
  location: string;
  farmer: string;
  governmentOfficial: string;
  auditor: string;
  state: string;
  district: string;
  village: string;
  language: string;
  signIn: string;
  createAccount: string;
  forgotPassword: string;
  rememberMe: string;
  termsAndConditions: string;
  privacyPolicy: string;
  agreeToTerms: string;
  biometricLogin: string;
  useFingerprint: string;
  useFaceId: string;
  loading: string;
  error: string;
  success: string;
}