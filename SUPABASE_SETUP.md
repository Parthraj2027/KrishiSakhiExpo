# Supabase Integration Setup Guide for Krishi Sakhi Farmer App

This guide will help you set up and configure Supabase for your Krishi Sakhi Farmer app with real database connectivity.

## 🚀 Quick Start

### 1. Environment Setup ✅ (Already Done)
Your `.env.local` file is already configured with your Supabase credentials:
- `EXPO_PUBLIC_SUPABASE_URL`: Your Supabase project URL
- `EXPO_PUBLIC_SUPABASE_ANON_KEY`: Your public API key
- `SUPABASE_SERVICE_ROLE_KEY`: Your service role key (for admin operations)

### 2. Database Schema Setup

**Option A: Using Supabase Dashboard (Recommended)**
1. Go to your [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your project: `csynqocosupwojlskvwi`
3. Navigate to **SQL Editor**
4. Run the following files in order:
   - First: Copy and paste the contents of `database/schema.sql`
   - Then: Copy and paste the contents of `database/setup.sql`

**Option B: Using the Setup Script**
```bash
# Run the database initialization script
npm run db:init
```

### 3. Verify Database Setup

After running the SQL scripts, you should have:
- ✅ Complete database schema with all tables
- ✅ Row Level Security (RLS) policies for data protection
- ✅ Sample data for testing
- ✅ Database views for optimized queries
- ✅ Triggers for automated business logic

## 📊 Database Schema Overview

### Core Tables
- **`profiles`** - User profiles (farmers, buyers, sellers)
- **`products`** - Master product catalog
- **`product_listings`** - Items for sale by farmers
- **`orders`** - Purchase orders and transactions
- **`order_items`** - Individual items within orders
- **`payments`** - Payment tracking
- **`reviews`** - Product and seller reviews
- **`quality_reports`** - AI-generated quality assessments
- **`certifications`** - Organic/quality certifications

### Key Features
- **Real-time subscriptions** for live updates
- **Automatic inventory management** via triggers
- **Comprehensive analytics** through database views
- **Security** with Row Level Security policies

## 🔧 Features Implemented

### 1. Dashboard Integration
The main dashboard (`app/(tabs)/index.tsx`) now connects to Supabase and displays:
- ✅ Real farmer profile data
- ✅ Live listing statistics
- ✅ Actual earnings and revenue
- ✅ Recent product listings
- ✅ Order history and analytics

### 2. Financial Management
The financial management component (`app/(tabs)/financial-management.tsx`) provides:
- ✅ Income and expense tracking
- ✅ Crop profitability analysis
- ✅ Financial analytics and charts
- ✅ Real-time financial metrics

### 3. Weather & Advisory
The weather advisory system (`app/(tabs)/weather-advisory.tsx`) includes:
- ✅ Current weather conditions
- ✅ Weather forecasts
- ✅ Farming advisories
- ✅ Soil condition monitoring

### 4. Community Hub
The community features (`app/(tabs)/community-hub.tsx`) offer:
- ✅ Farmer-to-farmer messaging
- ✅ Expert consultations
- ✅ Community forums
- ✅ Knowledge sharing

## 🎯 Quick Tests

### Test Database Connection
1. Start your Expo development server:
   ```bash
   npm start
   ```

2. Open the app and check the dashboard
   - If database tables exist, you'll see real data
   - If tables don't exist yet, you'll see placeholder data

### Test User Authentication
1. The app uses Supabase Auth for user management
2. User profiles are automatically created on signup
3. All data is filtered by user ID for security

## 🔒 Security Features

### Row Level Security (RLS)
- ✅ Users can only access their own data
- ✅ Public read access for product catalogs
- ✅ Secure authentication flow
- ✅ Protected API endpoints

### Data Privacy
- ✅ Environment variables are secure
- ✅ API keys are properly managed
- ✅ Sensitive data is encrypted

## 📱 App Features with Database Integration

### Farmer Dashboard
- **Live Statistics**: Real listings, orders, and revenue
- **Recent Activity**: Latest product listings and sales
- **Analytics**: Performance metrics and trends
- **Quick Actions**: Direct links to key functions

### Marketplace
- **Real Product Listings**: Connect to actual farmer inventory
- **Live Updates**: Real-time inventory changes
- **Search & Filter**: Database-powered search functionality
- **User Reviews**: Authentic buyer feedback

### Financial Management
- **Transaction Tracking**: Real income and expense records
- **Profitability Analysis**: Crop-specific financial metrics
- **Revenue Analytics**: Monthly and seasonal trends
- **Export Data**: Financial reports and summaries

### Quality Assessment
- **AI Integration**: Store quality assessment results
- **Historical Data**: Track quality trends over time
- **Certification Management**: Digital certificate storage

## 🛠️ Development Commands

```bash
# Start the development server
npm start

# Initialize the database (run once)
npm run db:init

# Check database setup instructions
npm run db:setup

# Run on Android
npm run android

# Run on iOS
npm run ios

# Run on Web
npm run web
```

## 🌟 What's Next?

### Immediate Next Steps:
1. **Run the database setup** using the SQL files
2. **Test the dashboard** to see real data
3. **Create your first product listing** to test the flow
4. **Explore the community features**

### Advanced Features to Implement:
- Real-time notifications
- Push notifications for orders
- Advanced analytics dashboard
- Offline sync capabilities
- Image upload for products
- Payment gateway integration

## 📞 Support

If you encounter any issues:
1. Check the Expo developer console for errors
2. Verify your Supabase project is active
3. Ensure all SQL scripts ran successfully
4. Check the network connection

## 🎉 Success!

Your Krishi Sakhi Farmer app is now fully integrated with Supabase! The app features:
- ✅ Real-time database connectivity
- ✅ Secure user authentication
- ✅ Comprehensive farmer management
- ✅ Live marketplace functionality
- ✅ Financial tracking and analytics
- ✅ Community features

Start by running the database setup and then test the dashboard to see your live farmer data!