/**
 * Enhanced Farmer Dashboard - Main Home Screen
 * Features: Personalized welcome, weather, market prices, analytics, quick actions
 * Integrated with Supabase for real-time data
 */

import Card from "@/components/ui/Card";
import { IconSymbol } from "@/components/ui/IconSymbol";
import AppText from "@/components/ui/Text";
import { Colors } from "@/constants/Colors";
import { BorderRadius, Spacing } from "@/constants/Design";
import { useColorScheme } from "@/hooks/useColorScheme";
import { supabase, useAuth } from "@/lib";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    Dimensions,
    RefreshControl,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View
} from "react-native";

const { width } = Dimensions.get('window');

interface WeatherData {
  temperature: number;
  condition: string;
  humidity: number;
  rainfall: number;
  windSpeed: number;
  forecast: {
    day: string;
    high: number;
    low: number;
    condition: string;
    icon: string;
  }[];
}

interface MarketPrice {
  crop: string;
  price: number;
  unit: string;
  change: number;
  trend: 'up' | 'down' | 'stable';
}

interface DashboardData {
  farmer: {
    name: string;
    location: string;
    avatar?: string;
    totalLand: number;
    activeProducts: number;
  };
  weather: WeatherData;
  marketPrices: MarketPrice[];
  earnings: {
    today: number;
    thisMonth: number;
    seasonal: number;
    growth: number;
  };
  tasks: {
    pending: number;
    dueToday: number;
    completed: number;
  };
  government: {
    pendingBenefits: number;
    schemes: {
      name: string;
      status: 'pending' | 'approved' | 'disbursed';
      amount?: number;
    }[];
  };
  dbStats?: {
    totalListings: number;
    activeListings: number;
    totalOrders: number;
    totalRevenue: number;
    recentListings: Array<{
      id: string;
      product_name: string;
      price_per_unit: number;
      status: string;
      created_at: string;
    }>;
  };
}

export default function FarmerDashboard() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const { user, loading: authLoading } = useAuth();
  const [refreshing, setRefreshing] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [loading, setLoading] = useState(true);
  
  // Mock data - in real app, this would come from API
  const [dashboardData, setDashboardData] = useState<DashboardData>({
    farmer: {
      name: user?.user_metadata?.full_name || "Farmer",
      location: "Khordha, Odisha",
      totalLand: 5.2,
      activeProducts: 0,
    },
    weather: {
      temperature: 28,
      condition: "Partly Cloudy",
      humidity: 65,
      rainfall: 2.5,
      windSpeed: 12,
      forecast: [
        { day: "Today", high: 30, low: 22, condition: "Sunny", icon: "sun.max" },
        { day: "Tomorrow", high: 29, low: 21, condition: "Cloudy", icon: "cloud" },
        { day: "Wed", high: 27, low: 20, condition: "Rain", icon: "cloud.rain" },
        { day: "Thu", high: 28, low: 22, condition: "Sunny", icon: "sun.max" },
        { day: "Fri", high: 31, low: 23, condition: "Hot", icon: "sun.max.fill" },
      ],
    },
    marketPrices: [
      { crop: "Rice", price: 2100, unit: "quintal", change: 5.2, trend: "up" },
      { crop: "Wheat", price: 2350, unit: "quintal", change: -2.1, trend: "down" },
      { crop: "Onion", price: 45, unit: "kg", change: 12.8, trend: "up" },
      { crop: "Potato", price: 22, unit: "kg", change: 0, trend: "stable" },
    ],
    earnings: {
      today: 0,
      thisMonth: 0,
      seasonal: 0,
      growth: 0,
    },
    tasks: {
      pending: 5,
      dueToday: 2,
      completed: 18,
    },
    government: {
      pendingBenefits: 3,
      schemes: [
        { name: "KALIA Scheme", status: "disbursed", amount: 25000 },
        { name: "PM-KISAN", status: "approved", amount: 6000 },
        { name: "Crop Insurance", status: "pending" },
      ],
    },
    dbStats: {
      totalListings: 0,
      activeListings: 0,
      totalOrders: 0,
      totalRevenue: 0,
      recentListings: [],
    },
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // Update every minute
    
    return () => clearInterval(timer);
  }, []);

  // Load real data from Supabase when user is available
  useEffect(() => {
    if (user && !authLoading) {
      loadDashboardData();
    }
  }, [user, authLoading]);

  const loadDashboardData = async () => {
    if (!user?.id) return;
    
    try {
      setLoading(true);
      
      // Load farmer profile
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      // Load farmer dashboard summary
      const { data: summary, error: summaryError } = await supabase
        .from('farmer_dashboard_summary')
        .select('*')
        .eq('farmer_id', user.id)
        .single();

      // Load recent listings
      const { data: listings, error: listingsError } = await supabase
        .from('marketplace_listings')
        .select('id, product_name, price_per_unit, status, created_at')
        .eq('farmer_id', user.id)
        .order('created_at', { ascending: false })
        .limit(3);

      // Load recent orders
      const { data: orders, error: ordersError } = await supabase
        .from('orders')
        .select('total_amount, status, created_at')
        .eq('seller_id', user.id)
        .eq('status', 'completed')
        .order('created_at', { ascending: false });

      // Calculate earnings
      let todayEarnings = 0;
      let monthlyEarnings = 0;
      if (orders && Array.isArray(orders)) {
        const today = new Date();
        const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
        const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        
        orders.forEach((order: any) => {
          const orderDate = new Date(order.created_at);
          const amount = Number(order.total_amount) || 0;
          if (orderDate >= startOfDay) {
            todayEarnings += amount;
          }
          if (orderDate >= startOfMonth) {
            monthlyEarnings += amount;
          }
        });
      }

      // Update dashboard data with real data
      setDashboardData(prev => ({
        ...prev,
        farmer: {
          ...prev.farmer,
          name: (profile as any)?.full_name || user?.user_metadata?.full_name || "Farmer",
          location: (profile as any)?.address || prev.farmer.location,
          activeProducts: (summary as any)?.active_listings || 0,
        },
        earnings: {
          ...prev.earnings,
          today: todayEarnings,
          thisMonth: monthlyEarnings,
          seasonal: (summary as any)?.completed_sales || 0,
        },
        dbStats: {
          totalListings: (summary as any)?.total_listings || 0,
          activeListings: (summary as any)?.active_listings || 0,
          totalOrders: (summary as any)?.total_orders || 0,
          totalRevenue: (summary as any)?.completed_sales || 0,
          recentListings: listings || [],
        },
      }));

      if (profileError && profileError.code !== 'PGRST116') console.warn('Profile error:', profileError);
      if (summaryError && summaryError.code !== 'PGRST116') console.warn('Summary error:', summaryError);
      if (listingsError && listingsError.code !== 'PGRST116') console.warn('Listings error:', listingsError);
      if (ordersError && ordersError.code !== 'PGRST116') console.warn('Orders error:', ordersError);

    } catch (error) {
      console.error('Error loading dashboard data:', error);
      // Don't show alert for missing tables during development
    } finally {
      setLoading(false);
    }
  };

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await loadDashboardData();
    setRefreshing(false);
  }, [user]);

  const quickActions = [
    {
      title: "Add Product",
      subtitle: "Register new crop",
      icon: "plus.circle.fill",
      color: colors.success,
      onPress: () => router.push("/(tabs)/marketplace"),
    },
    {
      title: "Quality Check",
      subtitle: "AI assessment",
      icon: "camera.fill",
      color: colors.info,
      onPress: () => router.push("/(tabs)/quality-assessment"),
    },
    {
      title: "More Features",
      subtitle: "Tasks, messages & more",
      icon: "ellipsis.circle.fill",
      color: colors.warning,
      onPress: () => router.push("/(tabs)/more"),
    },
    {
      title: "Weather Advisory",
      subtitle: "Farming tips",
      icon: "cloud.sun.fill",
      color: "#9C27B0",
      onPress: () => router.push("/(tabs)/weather-advisory"),
    },
  ];

  const renderWeatherCard = () => (
    <Card style={styles.weatherCard}>
      <View style={styles.weatherHeader}>
        <View>
          <AppText variant="h3" color="text">
            {dashboardData.weather.temperature}°C
          </AppText>
          <AppText variant="body2" color="textSecondary">
            {dashboardData.weather.condition}
          </AppText>
          <AppText variant="caption" color="textSecondary">
            {dashboardData.farmer.location}
          </AppText>
        </View>
        <IconSymbol 
          name="cloud.sun" 
          size={48} 
          color={colors.warning} 
        />
      </View>
      
      <View style={styles.weatherDetails}>
        <View style={styles.weatherDetailItem}>
          <IconSymbol name="drop" size={16} color={colors.info} />
          <AppText variant="caption" color="textSecondary">
            {dashboardData.weather.humidity}% Humidity
          </AppText>
        </View>
        <View style={styles.weatherDetailItem}>
          <IconSymbol name="wind" size={16} color={colors.info} />
          <AppText variant="caption" color="textSecondary">
            {dashboardData.weather.windSpeed} km/h
          </AppText>
        </View>
      </View>
      
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.forecastContainer}
      >
        {dashboardData.weather.forecast.map((day, index) => (
          <View key={index} style={styles.forecastItem}>
            <AppText variant="caption" color="textSecondary">
              {day.day}
            </AppText>
            <IconSymbol 
              name={day.icon as any} 
              size={24} 
              color={colors.warning} 
            />
            <AppText variant="body2" weight="semibold">
              {day.high}°
            </AppText>
            <AppText variant="caption" color="textSecondary">
              {day.low}°
            </AppText>
          </View>
        ))}
      </ScrollView>
    </Card>
  );

  const renderMarketPricesCard = () => (
    <Card>
      <View style={styles.cardHeader}>
        <AppText variant="h4" weight="semibold">
          Market Prices
        </AppText>
        <TouchableOpacity>
          <AppText variant="body2" color="primary">
            View All
          </AppText>
        </TouchableOpacity>
      </View>
      
      {dashboardData.marketPrices.map((item, index) => (
        <View key={index} style={styles.marketPriceItem}>
          <View style={styles.marketPriceInfo}>
            <AppText variant="body1" weight="semibold">
              {item.crop}
            </AppText>
            <AppText variant="body2" color="textSecondary">
              per {item.unit}
            </AppText>
          </View>
          <View style={styles.marketPriceValue}>
            <AppText variant="body1" weight="semibold">
              ₹{item.price}
            </AppText>
            <View style={[
              styles.marketPriceTrend,
              { backgroundColor: item.trend === 'up' ? colors.success : 
                              item.trend === 'down' ? colors.error : colors.tabIconDefault }
            ]}>
              <IconSymbol 
                name={item.trend === 'up' ? 'arrow.up' : 
                     item.trend === 'down' ? 'arrow.down' : 'minus'} 
                size={12} 
                color="white" 
              />
              <AppText variant="caption" style={{ color: 'white', marginLeft: 4 }}>
                {item.change}%
              </AppText>
            </View>
          </View>
        </View>
      ))}
    </Card>
  );

  return (
    <ScrollView 
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.scrollContent}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* Personalized Welcome */}
      <Card style={styles.welcomeCard}>
        <View style={styles.welcomeHeader}>
          <View style={styles.avatarContainer}>
            <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
              <AppText variant="h3" style={{ color: 'white' }}>
                {dashboardData.farmer.name.charAt(0)}
              </AppText>
            </View>
          </View>
          <View style={styles.welcomeText}>
            <AppText variant="h3" weight="bold">
              {getGreeting()}! 🌱
            </AppText>
            <AppText variant="body1" weight="semibold">
              {dashboardData.farmer.name}
            </AppText>
            <AppText variant="body2" color="textSecondary">
              {dashboardData.farmer.location} • {dashboardData.farmer.totalLand} acres
            </AppText>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <IconSymbol name="bell" size={24} color={colors.icon} />
          </TouchableOpacity>
        </View>
      </Card>

      {/* Stats Overview */}
      <View style={styles.statsGrid}>
        <Card style={styles.statCard}>
          <AppText variant="h2" weight="bold" color="success">
            {formatCurrency(dashboardData.earnings.today)}
          </AppText>
          <AppText variant="body2" color="textSecondary">
            Today's Earnings
          </AppText>
        </Card>
        
        <Card style={styles.statCard}>
          <AppText variant="h2" weight="bold" color="primary">
            {dashboardData.dbStats?.activeListings || dashboardData.farmer.activeProducts}
          </AppText>
          <AppText variant="body2" color="textSecondary">
            Active Products
          </AppText>
        </Card>
      </View>

      {/* Database Stats (if available) */}
      {dashboardData.dbStats && (
        <Card style={{ marginBottom: Spacing.lg }}>
          <AppText variant="h4" weight="semibold" style={{ marginBottom: Spacing.md }}>
            Farm Analytics (Live Data)
          </AppText>
          <View style={styles.dbStatsGrid}>
            <View style={styles.dbStatItem}>
              <AppText variant="h3" weight="bold" color="primary">
                {dashboardData.dbStats.totalListings}
              </AppText>
              <AppText variant="caption" color="textSecondary">Total Listings</AppText>
            </View>
            <View style={styles.dbStatItem}>
              <AppText variant="h3" weight="bold" color="success">
                {dashboardData.dbStats.totalOrders}
              </AppText>
              <AppText variant="caption" color="textSecondary">Total Orders</AppText>
            </View>
            <View style={styles.dbStatItem}>
              <AppText variant="h3" weight="bold" color="warning">
                {formatCurrency(dashboardData.dbStats.totalRevenue)}
              </AppText>
              <AppText variant="caption" color="textSecondary">Total Revenue</AppText>
            </View>
          </View>
          
          {dashboardData.dbStats.recentListings.length > 0 && (
            <View style={{ marginTop: Spacing.md }}>
              <AppText variant="body1" weight="semibold" style={{ marginBottom: Spacing.sm }}>
                Recent Listings
              </AppText>
              {dashboardData.dbStats.recentListings.map((listing, index) => (
                <View key={listing.id} style={styles.recentListingItem}>
                  <View style={styles.listingInfo}>
                    <AppText variant="body2" weight="medium">{listing.product_name}</AppText>
                    <AppText variant="caption" color="textSecondary">
                      {new Date(listing.created_at).toLocaleDateString()}
                    </AppText>
                  </View>
                  <View style={styles.listingPrice}>
                    <AppText variant="body2" weight="semibold" color="primary">
                      ₹{listing.price_per_unit}/kg
                    </AppText>
                    <View style={[styles.listingStatus, {
                      backgroundColor: listing.status === 'available' ? colors.success : colors.warning
                    }]}>
                      <AppText variant="caption" style={{ color: 'white' }}>
                        {listing.status}
                      </AppText>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          )}
        </Card>
      )}

      {/* Weather Card */}
      {renderWeatherCard()}

      {/* Quick Actions */}
      <Card>
        <AppText variant="h4" weight="semibold" style={{ marginBottom: 16 }}>
          Quick Actions
        </AppText>
        <View style={styles.quickActionsGrid}>
          {quickActions.map((action, index) => (
            <TouchableOpacity
              key={index}
              style={styles.quickActionCard}
              onPress={action.onPress}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIcon, { backgroundColor: action.color }]}>
                <IconSymbol name={action.icon as any} size={24} color="white" />
              </View>
              <AppText variant="body2" weight="semibold" style={{ marginTop: 8 }}>
                {action.title}
              </AppText>
              <AppText variant="caption" color="textSecondary" align="center">
                {action.subtitle}
              </AppText>
            </TouchableOpacity>
          ))}
        </View>
      </Card>

      {/* Market Prices */}
      {renderMarketPricesCard()}

      {/* Government Schemes */}
      <Card>
        <View style={styles.cardHeader}>
          <AppText variant="h4" weight="semibold">
            Government Schemes
          </AppText>
          <View style={[styles.badge, { backgroundColor: colors.warning }]}>
            <AppText variant="caption" style={{ color: 'white' }}>
              {dashboardData.government.pendingBenefits} pending
            </AppText>
          </View>
        </View>
        
        {dashboardData.government.schemes.map((scheme, index) => (
          <View key={index} style={styles.schemeItem}>
            <View style={styles.schemeInfo}>
              <AppText variant="body1" weight="semibold">
                {scheme.name}
              </AppText>
              {scheme.amount && (
                <AppText variant="body2" color="textSecondary">
                  {formatCurrency(scheme.amount)}
                </AppText>
              )}
            </View>
            <View style={[
              styles.schemeStatus,
              { 
                backgroundColor: scheme.status === 'disbursed' ? colors.success :
                               scheme.status === 'approved' ? colors.info : colors.warning
              }
            ]}>
              <AppText variant="caption" style={{ color: 'white' }}>
                {scheme.status.toUpperCase()}
              </AppText>
            </View>
          </View>
        ))}
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.md,
    paddingBottom: 100,
  },
  welcomeCard: {
    marginBottom: Spacing.lg,
  },
  welcomeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    marginRight: Spacing.md,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  welcomeText: {
    flex: 1,
  },
  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.lg,
  },
  weatherCard: {
    marginBottom: Spacing.lg,
  },
  weatherHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  weatherDetails: {
    flexDirection: 'row',
    gap: Spacing.lg,
    marginBottom: Spacing.md,
  },
  weatherDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  forecastContainer: {
    marginTop: Spacing.sm,
  },
  forecastItem: {
    alignItems: 'center',
    marginRight: Spacing.lg,
    gap: Spacing.xs,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  badge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.round,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  quickActionCard: {
    width: (width - Spacing.md * 3) / 2,
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
  },
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  marketPriceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  marketPriceInfo: {
    flex: 1,
  },
  marketPriceValue: {
    alignItems: 'flex-end',
  },
  marketPriceTrend: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.xs,
    paddingVertical: 2,
    borderRadius: BorderRadius.sm,
    marginTop: Spacing.xs,
  },
  schemeItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  schemeInfo: {
    flex: 1,
  },
  schemeStatus: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
  },
  dbStatsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dbStatItem: {
    alignItems: 'center',
    flex: 1,
  },
  recentListingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  listingInfo: {
    flex: 1,
  },
  listingPrice: {
    alignItems: 'flex-end',
  },
  listingStatus: {
    paddingHorizontal: Spacing.xs,
    paddingVertical: 2,
    borderRadius: BorderRadius.sm,
    marginTop: 2,
  },
});
