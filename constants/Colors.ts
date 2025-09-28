/**
 * Enhanced color palette optimized for light mode
 * Modern, clean design with good contrast and accessibility
 */

const tintColorLight = "#2E7D32"; // Modern green for agriculture theme
const tintColorDark = "#fff";

export const Colors = {
  light: {
    text: "#1A1A1A",
    background: "#FFFFFF",
    tint: tintColorLight,
    icon: "#616161",
    tabIconDefault: "#9E9E9E",
    tabIconSelected: tintColorLight,
    cardBackground: "#F8F9FA",
    cardBorder: "#E8E8E8",
    border: "#E0E0E0",
    success: "#10B981", // Emerald green for farming theme
    warning: "#F59E0B", // Amber for warnings
    error: "#EF4444", // Red for errors
    info: "#3B82F6", // Blue for info
    secondary: "#F5F5F5",
    accent: "#81C784",
    // New colors for enhanced UI
    primary: "#059669", // Primary green
    primaryLight: "#D1FAE5", // Light green background
    textSecondary: "#6B7280", // Secondary text color
    divider: "#E5E7EB", // Divider color
    surface: "#FAFAFA", // Surface color
    overlay: "rgba(0, 0, 0, 0.5)", // Modal overlay
  },
  dark: {
    text: "#ECEDEE",
    background: "#151718",
    tint: tintColorDark,
    icon: "#9BA1A6",
    tabIconDefault: "#9BA1A6",
    tabIconSelected: tintColorDark,
    cardBackground: "#1E1E1E",
    cardBorder: "#333333",
    border: "#333333",
    success: "#10B981",
    warning: "#F59E0B",
    error: "#EF4444",
    info: "#3B82F6",
    secondary: "#2A2A2A",
    accent: "#81C784",
    // New colors for enhanced UI
    primary: "#059669",
    primaryLight: "#064E3B",
    textSecondary: "#9CA3AF",
    divider: "#374151",
    surface: "#1F2937",
    overlay: "rgba(0, 0, 0, 0.7)",
  },
};
