import { Colors } from '@/constants/Colors';
import { BorderRadius, Shadows, Spacing } from '@/constants/Design';
import { useColorScheme } from '@/hooks/useColorScheme';
import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  shadow?: boolean;
  bordered?: boolean;
}

export default function Card({ 
  children, 
  style, 
  padding = 'md', 
  shadow = true,
  bordered = false 
}: CardProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const paddingValue = {
    none: 0,
    sm: Spacing.sm,
    md: Spacing.md,
    lg: Spacing.lg,
    xl: Spacing.xl,
  }[padding];

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.cardBackground,
          padding: paddingValue,
          borderColor: colors.cardBorder,
        },
        shadow && Shadows.md,
        bordered && styles.bordered,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: BorderRadius.lg,
  },
  bordered: {
    borderWidth: 1,
  },
});