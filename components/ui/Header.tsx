/**
 * Professional Header Component
 * Modern, clean header with proper safe area handling and professional design
 */

import { IconSymbol } from "@/components/ui/IconSymbol";
import { Colors } from "@/constants/Colors";
import { ComponentSizes, SafeAreas, Shadows, Spacing, Typography } from "@/constants/Design";
// import { useAuth } from "@/contexts/AuthContext";
import { useColorScheme } from "@/hooks/useColorScheme";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';

interface HeaderProps {
  title?: string;
  showBackButton?: boolean;
  showProfile?: boolean;
  showNotifications?: boolean;
  onBackPress?: () => void;
  rightComponent?: React.ReactNode;
}

export default function Header({
  title,
  showBackButton = false,
  showProfile = true,
  showNotifications = true,
  onBackPress,
  rightComponent,
}: HeaderProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];
  // const { user } = useAuth();
  const user = { email: 'farmer@example.com', user_metadata: { full_name: 'Demo Farmer' } }; // Mock user

  const handleBackPress = () => {
    if (onBackPress) {
      onBackPress();
    } else {
      router.back();
    }
  };

  const handleProfilePress = () => {
    router.push("/(tabs)/profile");
  };

  const handleNotificationPress = () => {
    // TODO: Navigate to notifications screen
    console.log("Navigate to notifications");
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  const getUserDisplayName = () => {
    if (user?.user_metadata?.full_name) {
      return user.user_metadata.full_name.split(" ")[0];
    }
    if (user?.email) {
      return user.email.split("@")[0];
    }
    return "Farmer";
  };

  return (
    <>
      <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />
      <SafeAreaView
        style={[styles.safeArea, { backgroundColor: colors.background }]}
        edges={['top']}
      >
        <View
          style={[
            styles.header,
            {
              backgroundColor: colors.background,
              borderBottomColor: colors.border,
            },
          ]}
        >
          {/* Left Section */}
          {/* Full Width Brand Section */}
          <View style={styles.brandContainer}>
            {showBackButton ? (
              <TouchableOpacity
                style={[styles.backButton, { backgroundColor: colors.cardBackground }]}
                onPress={handleBackPress}
                activeOpacity={0.8}
              >
                <IconSymbol name="chevron.left" size={ComponentSizes.icon.sm} color={colors.text} />
              </TouchableOpacity>
            ) : (
              <View style={styles.brandSection}>
                <View style={[styles.logo, { backgroundColor: '#10B981' }]}>
                  <IconSymbol name="leaf.fill" size={ComponentSizes.icon.lg} color="#FFFFFF" />
                </View>
                {/* Brand text completely removed */}
              </View>
            )}
            
            {title && (
              <Text
                style={[styles.headerTitle, { color: colors.text }]}
                numberOfLines={1}
              >
                {title}
              </Text>
            )}
            
            {/* Greeting section completely removed */}
          </View>

          {/* Right Section */}
          <View style={styles.rightSection}>
            {rightComponent ? (
              rightComponent
            ) : (
              <View style={styles.actionButtons}>
                {showNotifications && (
                  <TouchableOpacity
                    style={[styles.iconButton, { backgroundColor: colors.cardBackground }]}
                    onPress={handleNotificationPress}
                    activeOpacity={0.8}
                  >
                    <IconSymbol name="bell.fill" size={ComponentSizes.icon.sm} color={colors.tabIconDefault} />
                    <View style={[styles.notificationBadge, { backgroundColor: '#EF4444' }]}>
                      <Text style={styles.badgeText}>3</Text>
                    </View>
                  </TouchableOpacity>
                )}

                {showProfile && (
                  <TouchableOpacity
                    style={[styles.profileButton, { backgroundColor: '#10B981' }]}
                    onPress={handleProfilePress}
                    activeOpacity={0.8}
                  >
                    <IconSymbol
                      name="person.crop.circle.fill"
                      size={ComponentSizes.icon.md}
                      color="#FFFFFF"
                    />
                  </TouchableOpacity>
                )}
              </View>
            )}
          </View>
        </View>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    zIndex: 100,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    height: SafeAreas.headerHeight,
    borderBottomWidth: StyleSheet.hairlineWidth,
    ...Shadows.sm,
  },
  brandContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  rightSection: {
    alignItems: "flex-end",
    marginLeft: Spacing.md,
  },
  backButton: {
    width: ComponentSizes.button.md,
    height: ComponentSizes.button.md,
    borderRadius: ComponentSizes.button.md / 2,
    justifyContent: "center",
    alignItems: "center",
    ...Shadows.sm,
  },
  brandSection: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    marginRight: Spacing.sm,
    ...Shadows.sm,
  },
  brandTextContainer: {
    flex: 1,
  },
  greetingContainer: {
    alignItems: "center",
    flex: 1,
  },
  appName: {
    fontSize: 20,
    fontWeight: Typography.fontWeight.bold,
    letterSpacing: 0.1,
    lineHeight: 24,
  },
  tagline: {
    fontSize: 12,
    fontWeight: Typography.fontWeight.medium,
    marginTop: 2,
    opacity: 0.8,
  },
  headerTitle: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.semibold,
    textAlign: "center",
  },

  greeting: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.medium,
  },
  userName: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.semibold,
    marginTop: 2,
  },
  actionButtons: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  iconButton: {
    width: ComponentSizes.button.md,
    height: ComponentSizes.button.md,
    borderRadius: ComponentSizes.button.md / 2,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    ...Shadows.sm,
  },
  profileButton: {
    width: ComponentSizes.button.md,
    height: ComponentSizes.button.md,
    borderRadius: ComponentSizes.button.md / 2,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: Spacing.xs,
    ...Shadows.sm,
  },
  notificationBadge: {
    position: "absolute",
    top: -4,
    right: -4,
    width: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: Typography.fontSize.xs - 2,
    fontWeight: Typography.fontWeight.bold,
  },
});
