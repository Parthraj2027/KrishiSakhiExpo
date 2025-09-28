/**
 * Professional Design System
 * Consistent spacing, typography, and layout constants for the entire app
 */

import { Dimensions, Platform } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Screen dimensions and breakpoints
export const Layout = {
  window: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  },
  isSmallDevice: SCREEN_WIDTH < 375,
  isTablet: SCREEN_WIDTH >= 768,
  isLargeDevice: SCREEN_WIDTH >= 414,
};

// Professional spacing system (8pt grid)
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
};

// Typography system
export const Typography = {
  // Font sizes
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 28,
    display: 32,
  },
  // Font weights
  fontWeight: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
    extrabold: '800' as const,
  },
  // Line heights
  lineHeight: {
    tight: 1.2,
    normal: 1.4,
    relaxed: 1.6,
  },
};

// Border radius system
export const BorderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 24,
  round: 50,
};

// Shadow system
export const Shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
};

// Safe areas and header heights
export const SafeAreas = {
  statusBarHeight: Platform.select({
    ios: 44, // Standard iOS status bar
    android: 24, // Standard Android status bar
    default: 24,
  }),
  headerHeight: 60,
  tabBarHeight: Platform.select({
    ios: 83, // iOS tab bar with safe area
    android: 60, // Android tab bar
    default: 60,
  }),
  bottomInset: Platform.select({
    ios: 34, // iPhone X+ bottom safe area
    default: 0,
  }),
};

// Animation durations
export const Animations = {
  fast: 150,
  normal: 250,
  slow: 350,
  slower: 500,
};

// Component sizes
export const ComponentSizes = {
  button: {
    sm: 36,
    md: 44,
    lg: 52,
  },
  icon: {
    xs: 16,
    sm: 20,
    md: 24,
    lg: 28,
    xl: 32,
  },
  avatar: {
    sm: 32,
    md: 40,
    lg: 48,
    xl: 64,
  },
};

// Z-index system
export const ZIndex = {
  dropdown: 1000,
  modal: 2000,
  tooltip: 3000,
  toast: 4000,
  overlay: 5000,
};