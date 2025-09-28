import { Colors } from '@/constants/Colors';
import { BorderRadius, Spacing, Typography } from '@/constants/Design';
import { useColorScheme } from '@/hooks/useColorScheme';
import React from 'react';
import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  helper?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  variant?: 'outline' | 'filled';
}

export default function Input({
  label,
  error,
  helper,
  leftIcon,
  rightIcon,
  variant = 'outline',
  style,
  ...props
}: InputProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const getInputStyles = () => {
    const baseStyles = {
      fontSize: Typography.fontSize.md,
      color: colors.text,
      paddingHorizontal: Spacing.md,
      paddingVertical: Spacing.sm,
      borderRadius: BorderRadius.md,
      minHeight: 44,
    };

    if (variant === 'filled') {
      return {
        ...baseStyles,
        backgroundColor: colors.cardBackground,
        borderWidth: 1,
        borderColor: error ? colors.error : 'transparent',
      };
    }

    return {
      ...baseStyles,
      backgroundColor: colors.background,
      borderWidth: 1,
      borderColor: error ? colors.error : colors.cardBorder,
    };
  };

  return (
    <View style={styles.container}>
      {label && (
        <Text style={[styles.label, { color: colors.text }]}>
          {label}
        </Text>
      )}
      
      <View style={styles.inputContainer}>
        {leftIcon && (
          <View style={styles.leftIcon}>
            {leftIcon}
          </View>
        )}
        
        <TextInput
          style={[
            getInputStyles(),
            leftIcon ? styles.inputWithLeftIcon : null,
            rightIcon ? styles.inputWithRightIcon : null,
            style,
          ]}
          placeholderTextColor={colors.tabIconDefault}
          {...props}
        />
        
        {rightIcon && (
          <View style={styles.rightIcon}>
            {rightIcon}
          </View>
        )}
      </View>
      
      {error ? (
        <Text style={[styles.helperText, { color: colors.error }]}>
          {error}
        </Text>
      ) : helper ? (
        <Text style={[styles.helperText, { color: colors.tabIconDefault }]}>
          {helper}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.md,
  },
  label: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.medium,
    marginBottom: Spacing.xs,
  },
  inputContainer: {
    position: 'relative',
  },
  leftIcon: {
    position: 'absolute',
    left: Spacing.sm,
    top: '50%',
    transform: [{ translateY: -12 }],
    zIndex: 1,
  },
  rightIcon: {
    position: 'absolute',
    right: Spacing.sm,
    top: '50%',
    transform: [{ translateY: -12 }],
    zIndex: 1,
  },
  inputWithLeftIcon: {
    paddingLeft: 40,
  },
  inputWithRightIcon: {
    paddingRight: 40,
  },
  helperText: {
    fontSize: Typography.fontSize.xs,
    marginTop: Spacing.xs,
  },
});