import { Tabs } from "expo-router";
import React from "react";
import { ActivityIndicator, Platform, View } from "react-native";

// import AuthScreen from "@/components/AuthScreen";
import { HapticTab } from "@/components/HapticTab";
import Header from "@/components/ui/Header";
import { IconSymbol } from "@/components/ui/IconSymbol";
import TabBarBackground from "@/components/ui/TabBarBackground";
import { Colors } from "@/constants/Colors";
import { ComponentSizes, SafeAreas, Shadows, Spacing, Typography } from "@/constants/Design";
// import { useAuth } from "@/contexts/AuthContext";
import { useColorScheme } from "@/hooks/useColorScheme";

export default function TabLayout() {
  const colorScheme = useColorScheme();
  // Temporarily disable auth check to get app running
  // const { user, loading } = useAuth();
  const loading = false;
  const user = { id: 'temp-user' }; // Temporary mock user

  // Show loading spinner while checking authentication
  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator
          size="large"
          color={Colors[colorScheme ?? "light"].tint}
        />
      </View>
    );
  }

  // Show authentication screen if user is not logged in
  // if (!user) {
  //   return <AuthScreen />;
  // }

  // Show main app tabs if user is authenticated
  return (
    <View style={{ flex: 1, backgroundColor: Colors[colorScheme ?? "light"].background }}>
      <Header />
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: Colors[colorScheme ?? "light"].success,
          tabBarInactiveTintColor: Colors[colorScheme ?? "light"].tabIconDefault,
          headerShown: false,
          tabBarButton: HapticTab,
          tabBarBackground: TabBarBackground,
          tabBarStyle: {
            height: SafeAreas.tabBarHeight + 4,
            paddingBottom: Platform.OS === 'ios' ? SafeAreas.bottomInset + 4 : Spacing.sm + 4,
            paddingTop: Spacing.sm + 2,
            paddingHorizontal: Spacing.md,
            backgroundColor: Colors[colorScheme ?? "light"].background,
            borderTopWidth: 1,
            borderTopColor: Colors[colorScheme ?? "light"].border,
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            ...Shadows.lg,
          },
          tabBarLabelStyle: {
            fontSize: Typography.fontSize.xs,
            fontWeight: Typography.fontWeight.semibold,
            marginTop: Spacing.xs / 2,
          },
          tabBarIconStyle: {
            marginBottom: 0,
          },
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            title: "Home",
            tabBarIcon: ({ color, focused }) => (
              <IconSymbol
                size={focused ? ComponentSizes.icon.lg : ComponentSizes.icon.md}
                name="house.fill"
                color={color}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="marketplace-new"
          options={{
            title: "Products",
            tabBarIcon: ({ color, focused }) => (
              <IconSymbol
                size={focused ? ComponentSizes.icon.lg : ComponentSizes.icon.md}
                name="storefront.fill"
                color={color}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="marketplace"
          options={{
            title: "Market",
            tabBarIcon: ({ color, focused }) => (
              <IconSymbol
                size={focused ? ComponentSizes.icon.lg : ComponentSizes.icon.md}
                name="basket.fill"
                color={color}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="government-schemes"
          options={{
            title: "Schemes",
            tabBarIcon: ({ color, focused }) => (
              <IconSymbol
                size={focused ? ComponentSizes.icon.lg : ComponentSizes.icon.md}
                name="building.columns.fill"
                color={color}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="more"
          options={{
            title: "More",
            tabBarIcon: ({ color, focused }) => (
              <IconSymbol
                size={focused ? ComponentSizes.icon.lg : ComponentSizes.icon.md}
                name="ellipsis.circle.fill"
                color={color}
              />
            ),
          }}
        />

        {/* Hidden tabs - accessible via navigation but not shown in tab bar */}
        <Tabs.Screen
          name="profile-new"
          options={{
            href: null, // This hides the tab from the tab bar
          }}
        />
        <Tabs.Screen
          name="tasks-new"
          options={{
            href: null, // This hides the tab from the tab bar
          }}
        />
        <Tabs.Screen
          name="weather-advisory"
          options={{
            href: null, // This hides the tab from the tab bar
          }}
        />
        <Tabs.Screen
          name="index"
          options={{
            href: null, // This hides the tab from the tab bar
          }}
        />
        <Tabs.Screen
          name="dashboard"
          options={{
            href: null, // This hides the tab from the tab bar
          }}
        />
        <Tabs.Screen
          name="quality-assessment"
          options={{
            href: null, // This hides the tab from the tab bar
          }}
        />
        <Tabs.Screen
          name="financial-management"
          options={{
            href: null, // This hides the tab from the tab bar
          }}
        />
        <Tabs.Screen
          name="community-hub"
          options={{
            href: null, // This hides the tab from the tab bar
          }}
        />
        <Tabs.Screen
          name="blockchain"
          options={{
            href: null, // This hides the tab from the tab bar
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            href: null, // This hides the tab from the tab bar
          }}
        />
        <Tabs.Screen
          name="qr-codes"
          options={{
            href: null, // This hides the tab from the tab bar
          }}
        />
        <Tabs.Screen
          name="messages"
          options={{
            href: null, // This hides the tab from the tab bar
          }}
        />
        <Tabs.Screen
          name="explore"
          options={{
            href: null, // This hides the tab from the tab bar
          }}
        />
      </Tabs>
    </View>
  );
}
