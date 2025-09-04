import { ThemedView } from '@/components/ThemedView';
import React from 'react';
import { StyleSheet, ViewProps } from 'react-native';

interface CardProps extends ViewProps {
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'outlined';
  padding?: 'sm' | 'md' | 'lg';
}

export function Card({ 
  children, 
  variant = 'default', 
  padding = 'md', 
  style, 
  ...props 
}: CardProps) {
  const paddingStyle = padding === 'sm' ? styles.paddingSm : 
                      padding === 'md' ? styles.paddingMd : 
                      styles.paddingLg;
  
  const cardStyle = [
    styles.base,
    styles[variant],
    paddingStyle,
    style,
  ];

  return (
    <ThemedView style={cardStyle} {...props}>
      {children}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 12,
  },
  default: {
  },
  elevated: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  outlined: {
    borderWidth: 1,
    borderColor: '#dee2e6',
  },
  paddingSm: {
    padding: 8,
  },
  paddingMd: {
    padding: 16,
  },
  paddingLg: {
    padding: 24,
  },
});