import { Theme } from '@/constants/Theme';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface HeaderProps {
  title: string;
  subtitle?: string;
  icon?: string;
}

export default function Header({ title, subtitle, icon }: HeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.headerContent}>
        {icon && (
          <View style={styles.headerIcon}>
            <Text style={styles.headerIconText}>{icon}</Text>
          </View>
        )}
        <View style={styles.headerText}>
          <Text style={styles.headerTitle}>{title}</Text>
          {subtitle && <Text style={styles.headerSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      <View style={styles.headerDecoration} />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: Theme.colors.primary,
    paddingHorizontal: Theme.spacing.lg,
    paddingTop: Theme.spacing.xl,
    paddingBottom: Theme.spacing.xxl,
    position: 'relative',
    overflow: 'hidden',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 2,
  },
  headerText: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Theme.colors.white,
    marginBottom: Theme.spacing.xs,
  },
  headerSubtitle: {
    fontSize: 16,
    color: Theme.colors.white,
    opacity: 0.9,
  },
  headerIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Theme.colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Theme.spacing.lg,
    ...Theme.shadows.medium,
  },
  headerIconText: {
    fontSize: 24,
  },
  headerDecoration: {
    position: 'absolute',
    bottom: -20,
    right: -20,
    width: 100,
    height: 100,
    backgroundColor: Theme.colors.white,
    opacity: 0.1,
    borderRadius: 50,
  },
});
