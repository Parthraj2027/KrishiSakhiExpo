import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    Dimensions,
    RefreshControl,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Card from '../../components/ui/Card';
import AppText from '../../components/ui/Text';

const { width } = Dimensions.get('window');

interface FinancialRecord {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  description: string;
  category: string;
  date: string;
  paymentMethod: 'cash' | 'bank' | 'upi' | 'cheque';
  cropRelated?: string;
}

interface MonthlyData {
  month: string;
  income: number;
  expenses: number;
  profit: number;
}

interface CropProfitability {
  cropName: string;
  season: string;
  totalInvestment: number;
  totalRevenue: number;
  profit: number;
  profitMargin: number;
}

export default function FinancialManagement() {
  const [currentView, setCurrentView] = useState<'overview' | 'records' | 'analytics'>('overview');
  const [refreshing, setRefreshing] = useState(false);
  const [records] = useState<FinancialRecord[]>([
    {
      id: '1',
      type: 'income',
      amount: 25000,
      description: 'Rice Sale',
      category: 'Crop Sales',
      date: '2024-01-15',
      paymentMethod: 'bank',
      cropRelated: 'Rice'
    },
    {
      id: '2',
      type: 'expense',
      amount: 8000,
      description: 'Fertilizer Purchase',
      category: 'Farm Inputs',
      date: '2024-01-10',
      paymentMethod: 'cash',
      cropRelated: 'Wheat'
    },
    {
      id: '3',
      type: 'income',
      amount: 18000,
      description: 'Wheat Sale',
      category: 'Crop Sales',
      date: '2024-01-08',
      paymentMethod: 'upi',
      cropRelated: 'Wheat'
    },
    {
      id: '4',
      type: 'expense',
      amount: 5000,
      description: 'Equipment Maintenance',
      category: 'Maintenance',
      date: '2024-01-05',
      paymentMethod: 'bank'
    }
  ]);

  const [monthlyData] = useState<MonthlyData[]>([
    { month: 'Oct', income: 45000, expenses: 18000, profit: 27000 },
    { month: 'Nov', income: 52000, expenses: 22000, profit: 30000 },
    { month: 'Dec', income: 38000, expenses: 15000, profit: 23000 },
    { month: 'Jan', income: 43000, expenses: 13000, profit: 30000 }
  ]);

  const [cropProfitability] = useState<CropProfitability[]>([
    {
      cropName: 'Rice',
      season: 'Kharif 2023',
      totalInvestment: 35000,
      totalRevenue: 55000,
      profit: 20000,
      profitMargin: 57.1
    },
    {
      cropName: 'Wheat',
      season: 'Rabi 2023-24',
      totalInvestment: 28000,
      totalRevenue: 42000,
      profit: 14000,
      profitMargin: 50.0
    },
    {
      cropName: 'Cotton',
      season: 'Kharif 2023',
      totalInvestment: 45000,
      totalRevenue: 58000,
      profit: 13000,
      profitMargin: 28.9
    }
  ]);

  const onRefresh = async () => {
    setRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  const getTotalIncome = () => {
    return records
      .filter(record => record.type === 'income')
      .reduce((sum, record) => sum + record.amount, 0);
  };

  const getTotalExpenses = () => {
    return records
      .filter(record => record.type === 'expense')
      .reduce((sum, record) => sum + record.amount, 0);
  };

  const getNetProfit = () => {
    return getTotalIncome() - getTotalExpenses();
  };

  const getTypeColor = (type: 'income' | 'expense') => {
    return type === 'income' ? '#4CAF50' : '#F44336';
  };

  const getPaymentMethodIcon = (method: string) => {
    const icons = {
      cash: 'cash-outline',
      bank: 'card-outline',
      upi: 'phone-portrait-outline',
      cheque: 'document-text-outline'
    };
    return icons[method as keyof typeof icons] || 'wallet-outline';
  };

  const OverviewCard = ({ title, amount, subtitle, color, icon }: {
    title: string;
    amount: number;
    subtitle?: string;
    color: string;
    icon: string;
  }) => (
    <Card style={StyleSheet.flatten([styles.overviewCard, { width: (width - 60) / 2 }])} shadow>
      <View style={styles.overviewHeader}>
        <View style={[styles.iconContainer, { backgroundColor: color }]}>
          <Ionicons name={icon as any} size={20} color="white" />
        </View>
        <AppText variant="caption" color="textSecondary" style={styles.overviewTitle}>
          {title}
        </AppText>
      </View>
      <AppText variant="h3" weight="bold" style={{ color }}>
        ₹{amount.toLocaleString()}
      </AppText>
      {subtitle && (
        <AppText variant="caption" color="textSecondary">
          {subtitle}
        </AppText>
      )}
    </Card>
  );

  const RecordCard = ({ record }: { record: FinancialRecord }) => (
    <Card style={styles.recordCard} shadow>
      <View style={styles.recordHeader}>
        <View style={styles.recordInfo}>
          <View style={styles.recordTitleRow}>
            <View style={[styles.typeIndicator, { backgroundColor: getTypeColor(record.type) }]} />
            <AppText variant="body1" weight="semibold">{record.description}</AppText>
          </View>
          <AppText variant="caption" color="textSecondary">{record.category}</AppText>
          {record.cropRelated && (
            <View style={styles.cropTag}>
              <Ionicons name="leaf-outline" size={12} color="#4CAF50" />
              <AppText variant="caption" color="success">{record.cropRelated}</AppText>
            </View>
          )}
        </View>
        <View style={styles.recordAmount}>
          <AppText variant="h4" weight="bold" style={{ color: getTypeColor(record.type) }}>
            {record.type === 'income' ? '+' : '-'}₹{record.amount.toLocaleString()}
          </AppText>
        </View>
      </View>
      <View style={styles.recordFooter}>
        <View style={styles.recordMeta}>
          <Ionicons name="calendar-outline" size={14} color="#666" />
          <AppText variant="caption" color="textSecondary">
            {new Date(record.date).toLocaleDateString()}
          </AppText>
        </View>
        <View style={styles.recordMeta}>
          <Ionicons name={getPaymentMethodIcon(record.paymentMethod) as any} size={14} color="#666" />
          <AppText variant="caption" color="textSecondary">
            {record.paymentMethod.charAt(0).toUpperCase() + record.paymentMethod.slice(1)}
          </AppText>
        </View>
      </View>
    </Card>
  );

  const MonthlyChart = ({ data }: { data: MonthlyData }) => (
    <Card style={styles.chartCard} shadow>
      <AppText variant="body1" weight="semibold" style={styles.chartTitle}>
        {data.month}
      </AppText>
      <View style={styles.chartBars}>
        <View style={styles.barContainer}>
          <View style={[styles.bar, styles.incomeBar, { height: (data.income / 60000) * 80 }]} />
          <AppText variant="caption" color="textSecondary">Income</AppText>
          <AppText variant="caption" weight="medium" color="success">
            ₹{(data.income / 1000).toFixed(0)}k
          </AppText>
        </View>
        <View style={styles.barContainer}>
          <View style={[styles.bar, styles.expenseBar, { height: (data.expenses / 60000) * 80 }]} />
          <AppText variant="caption" color="textSecondary">Expenses</AppText>
          <AppText variant="caption" weight="medium" style={{ color: '#F44336' }}>
            ₹{(data.expenses / 1000).toFixed(0)}k
          </AppText>
        </View>
        <View style={styles.barContainer}>
          <View style={[styles.bar, styles.profitBar, { height: (data.profit / 60000) * 80 }]} />
          <AppText variant="caption" color="textSecondary">Profit</AppText>
          <AppText variant="caption" weight="medium" color="primary">
            ₹{(data.profit / 1000).toFixed(0)}k
          </AppText>
        </View>
      </View>
    </Card>
  );

  const CropProfitCard = ({ crop }: { crop: CropProfitability }) => (
    <Card style={styles.cropCard} shadow>
      <View style={styles.cropHeader}>
        <View style={styles.cropInfo}>
          <AppText variant="body1" weight="semibold">{crop.cropName}</AppText>
          <AppText variant="caption" color="textSecondary">{crop.season}</AppText>
        </View>
        <View style={[styles.profitBadge, { 
          backgroundColor: crop.profitMargin > 40 ? '#4CAF50' : crop.profitMargin > 20 ? '#FF9800' : '#F44336'
        }]}>
          <AppText variant="caption" style={{ color: 'white', fontSize: 10 }}>
            {crop.profitMargin.toFixed(1)}% profit
          </AppText>
        </View>
      </View>
      
      <View style={styles.cropMetrics}>
        <View style={styles.metricItem}>
          <AppText variant="caption" color="textSecondary">Investment:</AppText>
          <AppText variant="body2" weight="medium">₹{crop.totalInvestment.toLocaleString()}</AppText>
        </View>
        <View style={styles.metricItem}>
          <AppText variant="caption" color="textSecondary">Revenue:</AppText>
          <AppText variant="body2" weight="medium" color="success">
            ₹{crop.totalRevenue.toLocaleString()}
          </AppText>
        </View>
        <View style={styles.metricItem}>
          <AppText variant="caption" color="textSecondary">Profit:</AppText>
          <AppText variant="body2" weight="bold" color="primary">
            ₹{crop.profit.toLocaleString()}
          </AppText>
        </View>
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

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <AppText variant="h2" weight="bold">Financial Management</AppText>
        <AppText variant="body2" color="textSecondary">
          Track income, expenses, and profitability
        </AppText>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <TabButton view="overview" label="Overview" icon="stats-chart-outline" />
        <TabButton view="records" label="Records" icon="list-outline" />
        <TabButton view="analytics" label="Analytics" icon="analytics-outline" />
      </View>

      <ScrollView
        style={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {currentView === 'overview' && (
          <View style={styles.overviewContent}>
            {/* Summary Cards */}
            <View style={styles.summaryCards}>
              <OverviewCard
                title="Total Income"
                amount={getTotalIncome()}
                subtitle="This month"
                color="#4CAF50"
                icon="trending-up-outline"
              />
              <OverviewCard
                title="Total Expenses"
                amount={getTotalExpenses()}
                subtitle="This month"
                color="#F44336"
                icon="trending-down-outline"
              />
            </View>
            
            <View style={styles.summaryCards}>
              <OverviewCard
                title="Net Profit"
                amount={getNetProfit()}
                subtitle="This month"
                color="#2196F3"
                icon="cash-outline"
              />
              <OverviewCard
                title="Profit Margin"
                amount={getTotalIncome() > 0 ? Math.round((getNetProfit() / getTotalIncome()) * 100) : 0}
                subtitle="Percentage"
                color="#9C27B0"
                icon="trending-up"
              />
            </View>

            {/* Quick Actions */}
            <Card style={styles.quickActions} shadow>
              <AppText variant="body1" weight="semibold" style={styles.sectionTitle}>
                Quick Actions
              </AppText>
              <View style={styles.actionButtons}>
                <TouchableOpacity style={[styles.actionButton, styles.incomeButton]}>
                  <Ionicons name="add-circle" size={24} color="white" />
                  <AppText variant="body2" weight="medium" style={{ color: 'white' }}>
                    Add Income
                  </AppText>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.actionButton, styles.expenseButton]}>
                  <Ionicons name="remove-circle" size={24} color="white" />
                  <AppText variant="body2" weight="medium" style={{ color: 'white' }}>
                    Add Expense
                  </AppText>
                </TouchableOpacity>
              </View>
            </Card>

            {/* Recent Transactions */}
            <Card style={styles.recentTransactions} shadow>
              <View style={styles.sectionHeader}>
                <AppText variant="body1" weight="semibold">Recent Transactions</AppText>
                <TouchableOpacity onPress={() => setCurrentView('records')}>
                  <AppText variant="body2" color="primary">View All</AppText>
                </TouchableOpacity>
              </View>
              {records.slice(0, 3).map(record => (
                <RecordCard key={record.id} record={record} />
              ))}
            </Card>
          </View>
        )}

        {currentView === 'records' && (
          <View style={styles.recordsContent}>
            <Card style={styles.filterCard} shadow>
              <AppText variant="body1" weight="semibold" style={styles.sectionTitle}>
                Filter Records
              </AppText>
              <View style={styles.filterButtons}>
                <TouchableOpacity style={[styles.filterButton, styles.activeFilter]}>
                  <AppText variant="body2" weight="medium" style={{ color: 'white' }}>All</AppText>
                </TouchableOpacity>
                <TouchableOpacity style={styles.filterButton}>
                  <AppText variant="body2" weight="medium">Income</AppText>
                </TouchableOpacity>
                <TouchableOpacity style={styles.filterButton}>
                  <AppText variant="body2" weight="medium">Expenses</AppText>
                </TouchableOpacity>
              </View>
            </Card>

            {records.map(record => (
              <RecordCard key={record.id} record={record} />
            ))}
          </View>
        )}

        {currentView === 'analytics' && (
          <View style={styles.analyticsContent}>
            {/* Monthly Trends */}
            <Card style={styles.trendsCard} shadow>
              <AppText variant="body1" weight="semibold" style={styles.sectionTitle}>
                Monthly Trends
              </AppText>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View style={styles.chartsContainer}>
                  {monthlyData.map(data => (
                    <MonthlyChart key={data.month} data={data} />
                  ))}
                </View>
              </ScrollView>
            </Card>

            {/* Crop Profitability */}
            <Card style={styles.profitabilityCard} shadow>
              <AppText variant="body1" weight="semibold" style={styles.sectionTitle}>
                Crop Profitability Analysis
              </AppText>
              {cropProfitability.map(crop => (
                <CropProfitCard key={`${crop.cropName}-${crop.season}`} crop={crop} />
              ))}
            </Card>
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
    paddingHorizontal: 12,
    borderRadius: 8,
    marginHorizontal: 4,
  },
  activeTabButton: {
    backgroundColor: '#e8f5e8',
  },
  tabLabel: {
    marginLeft: 6,
    color: '#666',
  },
  activeTabLabel: {
    color: '#4CAF50',
  },
  content: {
    flex: 1,
  },
  overviewContent: {
    padding: 20,
  },
  summaryCards: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  overviewCard: {
    padding: 16,
  },
  overviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  overviewTitle: {
    flex: 1,
  },
  quickActions: {
    padding: 16,
    marginBottom: 20,
  },
  sectionTitle: {
    marginBottom: 12,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    marginHorizontal: 4,
  },
  incomeButton: {
    backgroundColor: '#4CAF50',
  },
  expenseButton: {
    backgroundColor: '#F44336',
  },
  recentTransactions: {
    padding: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  recordsContent: {
    padding: 20,
  },
  filterCard: {
    padding: 16,
    marginBottom: 20,
  },
  filterButtons: {
    flexDirection: 'row',
  },
  filterButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginRight: 8,
    backgroundColor: '#f0f0f0',
  },
  activeFilter: {
    backgroundColor: '#4CAF50',
  },
  recordCard: {
    padding: 16,
    marginBottom: 12,
  },
  recordHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  recordInfo: {
    flex: 1,
  },
  recordTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  typeIndicator: {
    width: 4,
    height: 16,
    borderRadius: 2,
    marginRight: 8,
  },
  cropTag: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  recordAmount: {
    alignItems: 'flex-end',
  },
  recordFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  recordMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  analyticsContent: {
    padding: 20,
  },
  trendsCard: {
    padding: 16,
    marginBottom: 20,
  },
  chartsContainer: {
    flexDirection: 'row',
  },
  chartCard: {
    padding: 12,
    marginRight: 12,
    width: 100,
    alignItems: 'center',
  },
  chartTitle: {
    marginBottom: 8,
  },
  chartBars: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 100,
  },
  barContainer: {
    alignItems: 'center',
    marginHorizontal: 2,
  },
  bar: {
    width: 8,
    borderRadius: 4,
    marginBottom: 4,
  },
  incomeBar: {
    backgroundColor: '#4CAF50',
  },
  expenseBar: {
    backgroundColor: '#F44336',
  },
  profitBar: {
    backgroundColor: '#2196F3',
  },
  profitabilityCard: {
    padding: 16,
  },
  cropCard: {
    padding: 16,
    marginBottom: 12,
  },
  cropHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cropInfo: {},
  profitBadge: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
  },
  cropMetrics: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metricItem: {
    alignItems: 'center',
  },
});