# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

Krishi Sakhi Farmer is a comprehensive React Native agricultural marketplace platform built with Expo that empowers farmers with modern technology. The app connects farmers with buyers, provides task management, messaging, and marketplace functionality.

## Tech Stack

- **Frontend**: React Native with Expo (~53.0.22)
- **Navigation**: Expo Router (file-based routing)
- **Backend**: Supabase (PostgreSQL with real-time subscriptions)
- **Styling**: NativeWind (Tailwind CSS for React Native)
- **Language**: TypeScript
- **State Management**: React Context API
- **Animations**: React Native Reanimated (~3.17.4)

## Development Commands

### Environment Setup
```bash
# Install dependencies
npm install

# Copy environment template and configure Supabase
cp .env.example .env.local
# Edit .env.local with your Supabase credentials:
# EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
# EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Install Expo CLI globally (if not already installed)
npm install -g @expo/cli
```

### Development
```bash
# Start Expo development server
npm start
# Alternative: expo start

# Platform-specific development
npm run android    # Android device/emulator
npm run ios       # iOS device/simulator
npm run web       # Web browser

# Development with specific options
expo start --clear         # Clear cache and start
expo start --tunnel        # Use tunnel connection
expo start --localhost     # Use localhost connection
expo start --dev-client    # Start with custom dev client
```

### Building & Deployment
```bash
# Install EAS CLI for building and deployment
npm install -g eas-cli

# Configure EAS Build
eas build:configure

# Build for development
eas build --profile development

# Build for production
eas build --profile production --platform android
eas build --profile production --platform ios
eas build --profile production --platform all

# Submit to app stores
eas submit --platform android
eas submit --platform ios

# Deploy to TestFlight (iOS)
npx testflight

# Deploy web app
npx eas-cli deploy
```

### Code Quality
```bash
# Run linting
npm run lint

# Reset project to clean state
npm run reset-project
```

### Database Testing
```bash
# Test database connection (if available)
node test-db-connection.js
```

## Architecture Overview

### Application Structure
```
app/                    # Expo Router pages
├── (tabs)/            # Tab navigation screens
│   ├── index.tsx      # Dashboard/Home
│   ├── marketplace.tsx # Product listings
│   ├── profile.tsx    # User profile
│   ├── tasks.tsx      # Farm task management (hidden tab)
│   ├── messages.tsx   # Messaging (hidden tab)
│   └── _layout.tsx    # Tab layout with auth guard
└── _layout.tsx        # Root layout with providers

services/              # Backend service layer
├── entities/         # Business logic services
├── repositories/     # Data access layer
├── validators/       # Input validation
├── auth.ts          # Authentication service
├── database.ts      # Enhanced base service class
└── config.ts        # Service configuration

components/           # Reusable UI components
├── ui/              # Basic UI components
└── [feature]/       # Feature-specific components

contexts/            # React contexts
└── AuthContext.tsx  # Authentication state management

lib/                 # Utilities and configurations
└── supabase/        # Supabase client configuration

types/               # TypeScript type definitions
├── supabase.ts      # Database type definitions
└── nativewind.d.ts  # NativeWind type extensions

assets/              # Static assets
├── fonts/          # Custom fonts
├── images/         # Images and icons
└── splash.png      # Splash screen

# Expo configuration files
app.json             # Basic app configuration
app.config.js        # Dynamic app configuration
babel.config.js      # Babel configuration for Expo
metro.config.js      # Metro bundler configuration
eas.json            # EAS Build configuration (if exists)
.env.example        # Environment variables template
.env.local          # Local environment variables
```

### Service Layer Architecture

The application follows a **Repository Pattern** with a **Service Layer**:

1. **Repositories** (`services/repositories/`): Handle data access and database operations
   - `BaseRepository`: Abstract base class with common CRUD operations
   - Entity-specific repositories extend BaseRepository
   - Includes advanced filtering, pagination, and error handling

2. **Services** (`services/entities/`): Business logic layer
   - `EnhancedBaseService`: Base service with validation and error handling
   - Entity-specific services handle business rules
   - Standardized response format with ServiceResponse type

3. **Database Configuration** (`services/config.ts`):
   - Table names constants
   - Business rules and validation
   - Rate limiting and feature flags
   - Response messages and error mappings

### Authentication Flow

The app uses **Supabase Authentication** with:
- Context-based auth state management (`contexts/AuthContext.tsx`)
- Auth guard in tab layout (`app/(tabs)/_layout.tsx`)
- Cross-platform storage adapter (AsyncStorage/localStorage)
- Row Level Security (RLS) for database access

### Database Schema

Key entities in the PostgreSQL database:
- **profiles**: User profiles and farmer information
- **products**: Product catalog
- **product_listings**: Farmer product listings
- **orders** / **order_items**: Order management
- **messages**: Communication system
- **farm_tasks**: Task management
- **reviews**: Rating and feedback system
- **certifications**: Product certifications
- **shipments**: Logistics tracking

## Development Guidelines

### Working with Services
1. **Creating new entities**: Extend `BaseRepository` and `EnhancedBaseService`
2. **Add table names** to `TABLE_NAMES` constant in `config.ts`
3. **Business rules** should be defined in `BUSINESS_RULES` constant
4. **Error handling** follows standardized ServiceResponse pattern

### Adding New Screens
1. **Main tabs**: Add to `app/(tabs)/` directory
2. **Hidden screens**: Add `href: null` in tab layout to hide from tab bar
3. **Modals/Stack screens**: Use standard Expo Router conventions
4. **Dynamic routes**: Use `[id].tsx` for parameter-based routes
5. **Nested layouts**: Create `_layout.tsx` files in subdirectories

#### Expo Router Examples
```typescript
// Dynamic route: app/products/[id].tsx
import { useLocalSearchParams } from 'expo-router';

export default function ProductDetails() {
  const { id } = useLocalSearchParams();
  return /* product details */;
}

// Modal: app/(modal)/product-form.tsx
import { router } from 'expo-router';

export default function ProductFormModal() {
  const handleClose = () => router.back();
  return /* modal content */;
}

// Navigation programmatically
import { router } from 'expo-router';

// Navigate to route
router.push('/products/123');

// Navigate with parameters
router.push({
  pathname: '/products/[id]',
  params: { id: '123' }
});

// Replace current route
router.replace('/dashboard');
```

### Styling
- Uses **NativeWind** (Tailwind CSS for React Native)
- Theme support via `useColorScheme` hook
- Platform-specific styling in tab bars and components

### State Management
- **Authentication**: AuthContext with Supabase session management
- **Local state**: React hooks (useState, useEffect)
- **Database state**: Direct Supabase client calls with real-time subscriptions

### Testing Database Connection
Use `test-db-connection.js` to verify:
- Supabase connection
- Table existence
- Basic query functionality
- Authentication state

### Expo Development Tools
```bash
# Clear Expo cache
npx expo start --clear

# Run with tunnel (for physical devices on different networks)
npx expo start --tunnel

# Open in specific simulator/device
npx expo start --ios
npx expo start --android

# Debug with React DevTools
npx expo start --dev-client

# Generate native code for debugging
npx expo prebuild

# Run on web with debugging
npx expo start --web
```

### Debugging & Development
- **Expo DevTools**: Access via Metro bundler URL
- **React Native Debugger**: Use with `expo start`
- **Flipper**: For advanced debugging with dev builds
- **Console logs**: Use `console.log()` - visible in terminal and DevTools
- **Error boundaries**: Implemented in `components/ErrorBoundary.tsx`
- **Hot reloading**: Enabled by default in development

### Performance Optimization
- **Bundle analysis**: Use `npx expo export --dev` to analyze bundle size
- **Image optimization**: Use `expo-image` instead of React Native Image
- **Bundle splitting**: Implement route-based code splitting with Expo Router
- **Memory profiling**: Use React Native Performance monitor

## Common Development Tasks

### Adding a New Database Table
1. Create table in Supabase dashboard
2. Add table name to `TABLE_NAMES` in `services/config.ts`
3. Create repository extending `BaseRepository`
4. Create service extending `EnhancedBaseService`
5. Add TypeScript types if needed
6. Update business rules in `BUSINESS_RULES` if applicable

### Adding Expo SDK Modules
```bash
# Install specific Expo modules
npx expo install expo-camera          # Camera functionality
npx expo install expo-image-picker     # Image selection
npx expo install expo-notifications   # Push notifications
npx expo install expo-location        # Location services
npx expo install expo-file-system     # File system access
npx expo install expo-secure-store    # Secure storage

# Auto-install compatible versions
npx expo install package-name
```

### Configuring App Settings (app.json/app.config.js)
```javascript
// app.config.js example additions
export default {
  expo: {
    // ... existing config
    permissions: [
      "CAMERA",
      "WRITE_EXTERNAL_STORAGE",
      "NOTIFICATIONS"
    ],
    notification: {
      icon: "./assets/notification-icon.png",
      color: "#4CAF50"
    },
    splash: {
      image: "./assets/splash.png",
      resizeMode: "contain",
      backgroundColor: "#4CAF50"
    }
  }
};
```

### Adding Authentication
- Authentication is handled globally through `AuthContext`
- Protected routes use auth guard in tab layout
- Supabase handles session management automatically

### Working with Real-time Data
```typescript
// Subscribe to real-time changes
const subscription = supabase
  .channel('table_changes')
  .on('postgres_changes', 
    { event: '*', schema: 'public', table: 'your_table' },
    (payload) => {
      // Handle real-time updates
    }
  )
  .subscribe();
```

### Platform-Specific Code
```typescript
import { Platform } from 'react-native';

// Platform-specific logic
if (Platform.OS === 'web') {
  // Web-specific code
} else if (Platform.OS === 'ios') {
  // iOS-specific code
} else {
  // Android-specific code
}
```

## Environment Variables

Required environment variables in `.env.local`:
```bash
EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Optional environment variables:
```bash
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
EXPO_PUBLIC_ENABLE_CACHING=true
EXPO_PUBLIC_ENABLE_ANALYTICS=true
EXPO_PUBLIC_ENABLE_PUSH_NOTIFICATIONS=true
EXPO_PUBLIC_ENABLE_OFFLINE_MODE=true
```

## Key Features Implementation

### Tab Navigation with Hidden Screens
- Uses Expo Router with tab layout
- Some screens (tasks, messages) are hidden from tab bar but accessible via navigation
- Authentication guard prevents access to tabs without login

### Service Layer with Repository Pattern
- Centralized data access through repositories
- Business logic separation in services
- Standardized error handling and validation
- Built-in pagination, filtering, and sorting

### Cross-Platform Supabase Client
- Handles web (localStorage) and native (AsyncStorage) storage
- Environment detection for proper configuration
- Error handling for missing environment variables

### Advanced Database Operations
- Complex joins and relationships in repositories
- Real-time subscriptions for live data updates
- Row Level Security for data access control
- Business rule validation before database operations

## Expo-Specific Best Practices

### Environment Variables
- Use `EXPO_PUBLIC_` prefix for client-side variables
- Store sensitive keys in EAS Secrets for production builds
- Never commit `.env.local` to version control

### Asset Management
- Use `expo-image` for optimized image handling
- Implement image caching for better performance
- Use vector icons from `@expo/vector-icons`

### Push Notifications
```typescript
// Configure push notifications
import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});
```

### Expo Updates (OTA)
- Configure in `app.config.js` for over-the-air updates
- Use `expo-updates` for custom update logic
- Test updates thoroughly before publishing

## Development Resources

- **Expo Documentation**: https://docs.expo.dev/
- **Expo Router Docs**: https://docs.expo.dev/router/introduction/
- **EAS Build Docs**: https://docs.expo.dev/build/introduction/
- **Supabase + Expo Guide**: https://docs.expo.dev/guides/using-supabase/
- **Expo Community Discord**: Connect with 50,000+ developers

## Troubleshooting

### Common Issues
1. **Metro bundler cache**: Clear with `npx expo start --clear`
2. **Module resolution**: Ensure correct import paths with Expo Router
3. **Platform differences**: Test on all target platforms regularly
4. **Build failures**: Check `eas build` logs for detailed errors
5. **Environment variables**: Verify `EXPO_PUBLIC_` prefix and restart dev server

Always ensure Supabase environment variables are properly configured before running the application. The app includes comprehensive error handling but requires valid database credentials to function properly.

**Note**: This project uses Expo SDK ~53.0.22. Always use `npx expo install` instead of `npm install` for Expo-compatible packages to ensure version compatibility.
