import { Colors } from '@/constants/Colors';
import { Typography } from '@/constants/Design';
import { useColorScheme } from '@/hooks/useColorScheme';
import React from 'react';
import { Text, TextStyle } from 'react-native';

interface TypographyProps {
  children: React.ReactNode;
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'body1' | 'body2' | 'caption' | 'overline';
  color?: 'primary' | 'secondary' | 'text' | 'textSecondary' | 'success' | 'warning' | 'error' | 'info';
  weight?: 'regular' | 'medium' | 'semibold' | 'bold' | 'extrabold';
  align?: 'left' | 'center' | 'right';
  style?: TextStyle;
  numberOfLines?: number;
}

export default function AppText({ 
  children, 
  variant = 'body1', 
  color = 'text',
  weight = 'regular',
  align = 'left',
  style,
  numberOfLines
}: TypographyProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const getVariantStyles = () => {
    const variants = {
      h1: { fontSize: Typography.fontSize.xxxl, lineHeight: Typography.fontSize.xxxl * 1.2 },
      h2: { fontSize: Typography.fontSize.xxl, lineHeight: Typography.fontSize.xxl * 1.2 },
      h3: { fontSize: Typography.fontSize.xl, lineHeight: Typography.fontSize.xl * 1.2 },
      h4: { fontSize: Typography.fontSize.lg, lineHeight: Typography.fontSize.lg * 1.3 },
      body1: { fontSize: Typography.fontSize.md, lineHeight: Typography.fontSize.md * 1.4 },
      body2: { fontSize: Typography.fontSize.sm, lineHeight: Typography.fontSize.sm * 1.4 },
      caption: { fontSize: Typography.fontSize.xs, lineHeight: Typography.fontSize.xs * 1.3 },
      overline: { 
        fontSize: Typography.fontSize.xs, 
        lineHeight: Typography.fontSize.xs * 1.3,
        textTransform: 'uppercase' as const,
        letterSpacing: 1
      },
    };
    return variants[variant];
  };

  const getColorValue = () => {
    const colorMap = {
      primary: colors.tint,
      secondary: colors.icon,
      text: colors.text,
      textSecondary: colors.tabIconDefault,
      success: colors.success,
      warning: colors.warning,
      error: colors.error,
      info: colors.info,
    };
    return colorMap[color];
  };

  const getWeightValue = () => {
    const weights = {
      regular: Typography.fontWeight.regular,
      medium: Typography.fontWeight.medium,
      semibold: Typography.fontWeight.semibold,
      bold: Typography.fontWeight.bold,
      extrabold: Typography.fontWeight.extrabold,
    };
    return weights[weight];
  };

  return (
    <Text
      style={[
        getVariantStyles(),
        {
          color: getColorValue(),
          fontWeight: getWeightValue(),
          textAlign: align,
        },
        style,
      ]}
      numberOfLines={numberOfLines}
    >
      {children}
    </Text>
  );
}