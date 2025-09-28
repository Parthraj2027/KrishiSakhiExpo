import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
    Dimensions,
    RefreshControl,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
// import * as Location from 'expo-location';
import Card from '../../components/ui/Card';
import AppText from '../../components/ui/Text';

const { width } = Dimensions.get('window');

interface WeatherData {
  current: {
    temperature: number;
    humidity: number;
    windSpeed: number;
    pressure: number;
    condition: string;
    icon: string;
    feelsLike: number;
    uvIndex: number;
    visibility: number;
  };
  location: {
    name: string;
    region: string;
    country: string;
    coordinates: {
      lat: number;
      lon: number;
    };
  };
  forecast: DayForecast[];
}

interface DayForecast {
  date: string;
  maxTemp: number;
  minTemp: number;
  condition: string;
  icon: string;
  rainChance: number;
  humidity: number;
  windSpeed: number;
}

interface Advisory {
  id: string;
  type: 'planting' | 'irrigation' | 'pest' | 'disease' | 'harvest' | 'general';
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  recommendedAction: string;
  validUntil: string;
  weatherRelated: boolean;
  crops?: string[];
}

interface SoilCondition {
  moisture: number;
  temperature: number;
  ph: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  recommendation: string;
}

export default function WeatherAdvisory() {
  const [currentView, setCurrentView] = useState<'weather' | 'forecast' | 'advisory' | 'soil'>('weather');
  const [refreshing, setRefreshing] = useState(false);
  const [locationPermission, setLocationPermission] = useState(false);
  const [loading, setLoading] = useState(true);

  const [weatherData] = useState<WeatherData>({
    current: {
      temperature: 28,
      humidity: 65,
      windSpeed: 12,
      pressure: 1013,
      condition: 'Partly Cloudy',
      icon: 'partly-sunny',
      feelsLike: 31,
      uvIndex: 6,
      visibility: 10
    },
    location: {
      name: 'Bhubaneswar',
      region: 'Odisha',
      country: 'India',
      coordinates: { lat: 20.2961, lon: 85.8245 }
    },
    forecast: [
      {
        date: '2024-01-25',
        maxTemp: 30,
        minTemp: 18,
        condition: 'Sunny',
        icon: 'sunny',
        rainChance: 10,
        humidity: 60,
        windSpeed: 8
      },
      {
        date: '2024-01-26',
        maxTemp: 32,
        minTemp: 20,
        condition: 'Partly Cloudy',
        icon: 'partly-sunny',
        rainChance: 20,
        humidity: 65,
        windSpeed: 10
      },
      {
        date: '2024-01-27',
        maxTemp: 29,
        minTemp: 19,
        condition: 'Light Rain',
        icon: 'rainy',
        rainChance: 70,
        humidity: 80,
        windSpeed: 15
      },
      {
        date: '2024-01-28',
        maxTemp: 26,
        minTemp: 17,
        condition: 'Heavy Rain',
        icon: 'rainy',
        rainChance: 90,
        humidity: 85,
        windSpeed: 20
      },
      {
        date: '2024-01-29',
        maxTemp: 28,
        minTemp: 18,
        condition: 'Cloudy',
        icon: 'cloudy',
        rainChance: 40,
        humidity: 70,
        windSpeed: 12
      }
    ]
  });

  const [advisories] = useState<Advisory[]>([
    {
      id: '1',
      type: 'irrigation',
      title: 'Reduce Irrigation',
      description: 'Heavy rainfall expected in next 2 days. Reduce irrigation to prevent waterlogging.',
      priority: 'high',
      recommendedAction: 'Skip next 2-3 irrigation cycles. Ensure proper drainage in fields.',
      validUntil: '2024-01-30',
      weatherRelated: true,
      crops: ['Rice', 'Wheat', 'Sugarcane']
    },
    {
      id: '2',
      type: 'disease',
      title: 'Fungal Disease Alert',
      description: 'High humidity and temperature conditions favor fungal diseases in crops.',
      priority: 'medium',
      recommendedAction: 'Apply preventive fungicide spray. Monitor crops daily for early symptoms.',
      validUntil: '2024-02-05',
      weatherRelated: true,
      crops: ['Tomato', 'Potato', 'Brinjal']
    },
    {
      id: '3',
      type: 'planting',
      title: 'Optimal Planting Window',
      description: 'Weather conditions are favorable for sowing summer crops.',
      priority: 'medium',
      recommendedAction: 'Prepare seedbed and start sowing summer vegetables and fodder crops.',
      validUntil: '2024-02-15',
      weatherRelated: true,
      crops: ['Maize', 'Sunflower', 'Green Gram']
    },
    {
      id: '4',
      type: 'pest',
      title: 'Aphid Infestation Risk',
      description: 'Current weather conditions may increase aphid population.',
      priority: 'low',
      recommendedAction: 'Monitor crops for aphid presence. Use yellow sticky traps.',
      validUntil: '2024-02-01',
      weatherRelated: true,
      crops: ['Mustard', 'Pea', 'Chickpea']
    }
  ]);

  const [soilCondition] = useState<SoilCondition>({
    moisture: 45,
    temperature: 24,
    ph: 6.8,
    nitrogen: 280,
    phosphorus: 35,
    potassium: 180,
    recommendation: 'Soil conditions are optimal for most crops. Consider adding organic matter to improve water retention.'
  });

  useEffect(() => {
    requestLocationPermission();
  }, []);

  const requestLocationPermission = async () => {
    try {
      // const { status } = await Location.requestForegroundPermissionsAsync();
      // setLocationPermission(status === 'granted');
      setLocationPermission(true); // Mock for now
      setLoading(false);
    } catch (error) {
      console.error('Error requesting location permission:', error);
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setRefreshing(false);
  };

  const getWeatherIcon = (condition: string) => {
    const iconMap: { [key: string]: string } = {
      'sunny': 'sunny',
      'partly-sunny': 'partly-sunny',
      'cloudy': 'cloudy',
      'rainy': 'rainy',
      'thunderstorm': 'thunderstorm',
      'snow': 'snow'
    };
    return iconMap[condition] || 'partly-sunny';
  };

  const getPriorityColor = (priority: string) => {
    const colors = {
      low: '#4CAF50',
      medium: '#FF9800',
      high: '#F44336',
      critical: '#9C27B0'
    };
    return colors[priority as keyof typeof colors] || '#666';
  };

  const getAdvisoryIcon = (type: string) => {
    const icons = {
      planting: 'leaf',
      irrigation: 'water',
      pest: 'bug',
      disease: 'medical',
      harvest: 'cut',
      general: 'information-circle'
    };
    return icons[type as keyof typeof icons] || 'information-circle';
  };

  const WeatherCard = () => (
    <Card style={styles.weatherCard} shadow>
      <View style={styles.weatherHeader}>
        <View style={styles.locationInfo}>
          <View style={styles.locationRow}>
            <Ionicons name="location" size={16} color="#666" />
            <AppText variant="body2" color="textSecondary">
              {weatherData.location.name}, {weatherData.location.region}
            </AppText>
          </View>
          <AppText variant="caption" color="textSecondary">
            Last updated: {new Date().toLocaleTimeString()}
          </AppText>
        </View>
        <TouchableOpacity style={styles.refreshButton} onPress={onRefresh}>
          <Ionicons name="refresh" size={20} color="#4CAF50" />
        </TouchableOpacity>
      </View>

      <View style={styles.currentWeather}>
        <View style={styles.temperatureSection}>
          <View style={styles.tempMain}>
            <Ionicons name={getWeatherIcon(weatherData.current.icon) as any} size={48} color="#4CAF50" />
            <AppText variant="h1" weight="bold" color="primary">
              {weatherData.current.temperature}°C
            </AppText>
          </View>
          <AppText variant="body1" color="textSecondary">
            {weatherData.current.condition}
          </AppText>
          <AppText variant="caption" color="textSecondary">
            Feels like {weatherData.current.feelsLike}°C
          </AppText>
        </View>
      </View>

      <View style={styles.weatherDetails}>
        <View style={styles.detailItem}>
          <Ionicons name="water" size={16} color="#2196F3" />
          <AppText variant="caption" color="textSecondary">Humidity</AppText>
          <AppText variant="body2" weight="medium">{weatherData.current.humidity}%</AppText>
        </View>
        <View style={styles.detailItem}>
          <Ionicons name="leaf" size={16} color="#4CAF50" />
          <AppText variant="caption" color="textSecondary">Wind</AppText>
          <AppText variant="body2" weight="medium">{weatherData.current.windSpeed} km/h</AppText>
        </View>
        <View style={styles.detailItem}>
          <Ionicons name="speedometer" size={16} color="#FF9800" />
          <AppText variant="caption" color="textSecondary">Pressure</AppText>
          <AppText variant="body2" weight="medium">{weatherData.current.pressure} mb</AppText>
        </View>
        <View style={styles.detailItem}>
          <Ionicons name="sunny" size={16} color="#FFC107" />
          <AppText variant="caption" color="textSecondary">UV Index</AppText>
          <AppText variant="body2" weight="medium">{weatherData.current.uvIndex}</AppText>
        </View>
      </View>
    </Card>
  );

  const ForecastCard = ({ forecast }: { forecast: DayForecast }) => (
    <Card style={styles.forecastCard} shadow>
      <AppText variant="caption" weight="medium" color="textSecondary">
        {new Date(forecast.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
      </AppText>
      <View style={styles.forecastIcon}>
        <Ionicons name={getWeatherIcon(forecast.icon) as any} size={32} color="#4CAF50" />
      </View>
      <AppText variant="caption" color="textSecondary" style={styles.forecastCondition}>
        {forecast.condition}
      </AppText>
      <View style={styles.forecastTemp}>
        <AppText variant="body2" weight="semibold">{forecast.maxTemp}°</AppText>
        <AppText variant="caption" color="textSecondary">{forecast.minTemp}°</AppText>
      </View>
      <View style={styles.forecastDetails}>
        <View style={styles.forecastDetailItem}>
          <Ionicons name="rainy" size={12} color="#2196F3" />
          <AppText variant="caption" color="textSecondary">{forecast.rainChance}%</AppText>
        </View>
        <View style={styles.forecastDetailItem}>
          <Ionicons name="leaf" size={12} color="#4CAF50" />
          <AppText variant="caption" color="textSecondary">{forecast.windSpeed} km/h</AppText>
        </View>
      </View>
    </Card>
  );

  const AdvisoryCard = ({ advisory }: { advisory: Advisory }) => (
    <Card style={styles.advisoryCard} shadow>
      <View style={styles.advisoryHeader}>
        <View style={styles.advisoryTitleRow}>
          <View style={[styles.advisoryIcon, { backgroundColor: getPriorityColor(advisory.priority) + '20' }]}>
            <Ionicons 
              name={getAdvisoryIcon(advisory.type) as any} 
              size={20} 
              color={getPriorityColor(advisory.priority)} 
            />
          </View>
          <View style={styles.advisoryTitleInfo}>
            <AppText variant="body1" weight="semibold">{advisory.title}</AppText>
            <View style={styles.advisoryMeta}>
              <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(advisory.priority) }]}>
                <AppText variant="caption" style={{ color: 'white', fontSize: 10 }}>
                  {advisory.priority.toUpperCase()}
                </AppText>
              </View>
              {advisory.weatherRelated && (
                <View style={styles.weatherBadge}>
                  <Ionicons name="partly-sunny" size={10} color="#4CAF50" />
                  <AppText variant="caption" color="success">Weather</AppText>
                </View>
              )}
            </View>
          </View>
        </View>
      </View>
      
      <AppText variant="body2" color="textSecondary" style={styles.advisoryDescription}>
        {advisory.description}
      </AppText>
      
      <View style={styles.advisoryAction}>
        <AppText variant="caption" color="textSecondary">Recommended Action:</AppText>
        <AppText variant="body2" weight="medium" style={styles.actionText}>
          {advisory.recommendedAction}
        </AppText>
      </View>

      {advisory.crops && (
        <View style={styles.advisoryCrops}>
          <AppText variant="caption" color="textSecondary">Applicable to:</AppText>
          <View style={styles.cropTags}>
            {advisory.crops.map(crop => (
              <View key={crop} style={styles.cropTag}>
                <AppText variant="caption" color="success">{crop}</AppText>
              </View>
            ))}
          </View>
        </View>
      )}

      <View style={styles.advisoryFooter}>
        <AppText variant="caption" color="textSecondary">
          Valid until: {new Date(advisory.validUntil).toLocaleDateString()}
        </AppText>
      </View>
    </Card>
  );

  const SoilCard = () => (
    <Card style={styles.soilCard} shadow>
      <AppText variant="body1" weight="semibold" style={styles.soilTitle}>
        Current Soil Conditions
      </AppText>
      
      <View style={styles.soilMetrics}>
        <View style={styles.soilMetricRow}>
          <View style={styles.soilMetric}>
            <View style={styles.soilMetricHeader}>
              <Ionicons name="water" size={16} color="#2196F3" />
              <AppText variant="caption" color="textSecondary">Moisture</AppText>
            </View>
            <AppText variant="h4" weight="bold" color="primary">{soilCondition.moisture}%</AppText>
          </View>
          <View style={styles.soilMetric}>
            <View style={styles.soilMetricHeader}>
              <Ionicons name="thermometer" size={16} color="#FF9800" />
              <AppText variant="caption" color="textSecondary">Temperature</AppText>
            </View>
            <AppText variant="h4" weight="bold" color="primary">{soilCondition.temperature}°C</AppText>
          </View>
        </View>

        <View style={styles.soilMetricRow}>
          <View style={styles.soilMetric}>
            <View style={styles.soilMetricHeader}>
              <Ionicons name="flask" size={16} color="#9C27B0" />
              <AppText variant="caption" color="textSecondary">pH Level</AppText>
            </View>
            <AppText variant="h4" weight="bold" color="primary">{soilCondition.ph}</AppText>
          </View>
          <View style={styles.soilMetric}>
            <View style={styles.soilMetricHeader}>
              <Ionicons name="leaf" size={16} color="#4CAF50" />
              <AppText variant="caption" color="textSecondary">NPK Status</AppText>
            </View>
            <AppText variant="body2" weight="medium" color="success">Good</AppText>
          </View>
        </View>
      </View>

      <View style={styles.nutrientLevels}>
        <AppText variant="body2" weight="semibold" style={styles.nutrientTitle}>
          Nutrient Levels (ppm)
        </AppText>
        <View style={styles.nutrientItem}>
          <AppText variant="caption" color="textSecondary">Nitrogen (N)</AppText>
          <View style={styles.nutrientBar}>
            <View style={[styles.nutrientFill, { width: '70%', backgroundColor: '#4CAF50' }]} />
          </View>
          <AppText variant="caption" weight="medium">{soilCondition.nitrogen}</AppText>
        </View>
        <View style={styles.nutrientItem}>
          <AppText variant="caption" color="textSecondary">Phosphorus (P)</AppText>
          <View style={styles.nutrientBar}>
            <View style={[styles.nutrientFill, { width: '45%', backgroundColor: '#FF9800' }]} />
          </View>
          <AppText variant="caption" weight="medium">{soilCondition.phosphorus}</AppText>
        </View>
        <View style={styles.nutrientItem}>
          <AppText variant="caption" color="textSecondary">Potassium (K)</AppText>
          <View style={styles.nutrientBar}>
            <View style={[styles.nutrientFill, { width: '60%', backgroundColor: '#2196F3' }]} />
          </View>
          <AppText variant="caption" weight="medium">{soilCondition.potassium}</AppText>
        </View>
      </View>

      <View style={styles.soilRecommendation}>
        <AppText variant="caption" color="textSecondary">Recommendation:</AppText>
        <AppText variant="body2" style={styles.recommendationText}>
          {soilCondition.recommendation}
        </AppText>
      </View>
    </Card>
  );

  const TabButton = ({ view, label, icon }: { view: string; label: string; icon: string }) => (
    <TouchableOpacity
      style={[styles.tabButton, currentView === view && styles.activeTabButton]}
      onPress={() => setCurrentView(view as any)}
    >
      <Ionicons name={icon as any} size={20} color={currentView === view ? '#4CAF50' : '#666'} />
      <AppText variant="caption" weight="medium" style={StyleSheet.flatten([
        styles.tabLabel,
        currentView === view && styles.activeTabLabel
      ])}>
        {label}
      </AppText>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <AppText variant="body1">Loading weather data...</AppText>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <AppText variant="h2" weight="bold">Weather & Advisory</AppText>
        <AppText variant="body2" color="textSecondary">
          Weather forecasts and farming advisories
        </AppText>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <TabButton view="weather" label="Current" icon="partly-sunny" />
        <TabButton view="forecast" label="Forecast" icon="calendar" />
        <TabButton view="advisory" label="Advisory" icon="notifications" />
        <TabButton view="soil" label="Soil" icon="earth" />
      </View>

      <ScrollView
        style={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {currentView === 'weather' && (
          <View style={styles.weatherContent}>
            <WeatherCard />
          </View>
        )}

        {currentView === 'forecast' && (
          <View style={styles.forecastContent}>
            <AppText variant="body1" weight="semibold" style={styles.sectionTitle}>
              5-Day Weather Forecast
            </AppText>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.forecastList}>
                {weatherData.forecast.map((forecast, index) => (
                  <ForecastCard key={index} forecast={forecast} />
                ))}
              </View>
            </ScrollView>
          </View>
        )}

        {currentView === 'advisory' && (
          <View style={styles.advisoryContent}>
            <View style={styles.advisoryHeader}>
              <AppText variant="body1" weight="semibold">Farming Advisories</AppText>
              <AppText variant="caption" color="textSecondary">
                {advisories.length} active advisories
              </AppText>
            </View>
            {advisories.map(advisory => (
              <AdvisoryCard key={advisory.id} advisory={advisory} />
            ))}
          </View>
        )}

        {currentView === 'soil' && (
          <View style={styles.soilContent}>
            <SoilCard />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    padding: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  tabButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 8,
    borderRadius: 8,
    marginHorizontal: 2,
  },
  activeTabButton: {
    backgroundColor: '#e8f5e8',
  },
  tabLabel: {
    marginLeft: 4,
    color: '#666',
    fontSize: 12,
  },
  activeTabLabel: {
    color: '#4CAF50',
  },
  content: {
    flex: 1,
  },
  weatherContent: {
    padding: 20,
  },
  weatherCard: {
    padding: 20,
  },
  weatherHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  locationInfo: {},
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  refreshButton: {
    padding: 8,
  },
  currentWeather: {
    alignItems: 'center',
    marginBottom: 24,
  },
  temperatureSection: {
    alignItems: 'center',
  },
  tempMain: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  weatherDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailItem: {
    alignItems: 'center',
    flex: 1,
  },
  forecastContent: {
    padding: 20,
  },
  sectionTitle: {
    marginBottom: 16,
  },
  forecastList: {
    flexDirection: 'row',
  },
  forecastCard: {
    padding: 12,
    marginRight: 12,
    width: 100,
    alignItems: 'center',
  },
  forecastIcon: {
    marginVertical: 8,
  },
  forecastCondition: {
    textAlign: 'center',
    marginBottom: 8,
  },
  forecastTemp: {
    alignItems: 'center',
    marginBottom: 8,
  },
  forecastDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  forecastDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  advisoryContent: {
    padding: 20,
  },
  advisoryHeader: {
    marginBottom: 16,
  },
  advisoryCard: {
    padding: 16,
    marginBottom: 12,
  },
  advisoryTitleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  advisoryIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  advisoryTitleInfo: {
    flex: 1,
  },
  advisoryMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  priorityBadge: {
    paddingVertical: 2,
    paddingHorizontal: 6,
    borderRadius: 8,
    marginRight: 8,
  },
  weatherBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e8f5e8',
    paddingVertical: 2,
    paddingHorizontal: 6,
    borderRadius: 8,
  },
  advisoryDescription: {
    marginVertical: 12,
    lineHeight: 20,
  },
  advisoryAction: {
    marginBottom: 12,
  },
  actionText: {
    marginTop: 4,
    lineHeight: 18,
  },
  advisoryCrops: {
    marginBottom: 12,
  },
  cropTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 4,
  },
  cropTag: {
    backgroundColor: '#e8f5e8',
    paddingVertical: 2,
    paddingHorizontal: 6,
    borderRadius: 8,
    marginRight: 6,
    marginBottom: 4,
  },
  advisoryFooter: {
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 8,
  },
  soilContent: {
    padding: 20,
  },
  soilCard: {
    padding: 20,
  },
  soilTitle: {
    marginBottom: 16,
  },
  soilMetrics: {
    marginBottom: 20,
  },
  soilMetricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  soilMetric: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 8,
  },
  soilMetricHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  nutrientLevels: {
    marginBottom: 20,
  },
  nutrientTitle: {
    marginBottom: 12,
  },
  nutrientItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  nutrientBar: {
    flex: 1,
    height: 6,
    backgroundColor: '#f0f0f0',
    borderRadius: 3,
    marginHorizontal: 12,
  },
  nutrientFill: {
    height: '100%',
    borderRadius: 3,
  },
  soilRecommendation: {
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
  },
  recommendationText: {
    marginTop: 4,
    lineHeight: 18,
  },
});