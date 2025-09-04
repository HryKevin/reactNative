import { Theme } from '@/constants/Theme';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Obstacle } from '../models/Obstacle';

interface ObstacleCardProps {
  obstacle: Obstacle;
  onDelete: (id: string) => void;
}

export default function ObstacleCard({ obstacle, onDelete }: ObstacleCardProps) {
  return (
    <View style={styles.obstacleCard}>
      <View style={styles.obstacleInfo}>
        <Text style={styles.obstacleTitle}>📋 {obstacle.title}</Text>
        {obstacle.description && (
          <Text style={styles.obstacleDescription}>📝 {obstacle.description}</Text>
        )}
        {obstacle.latitude && obstacle.longitude && (
          <Text style={styles.obstacleLocation}>
            📍 {obstacle.latitude.toFixed(4)}, {obstacle.longitude.toFixed(4)}
          </Text>
        )}
      </View>
      <TouchableOpacity 
        style={styles.deleteButton}
        onPress={() => onDelete(obstacle.id)}
      >
        <Text style={styles.deleteButtonText}>🗑️</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  obstacleCard: {
    padding: Theme.spacing.md,
    marginBottom: Theme.spacing.sm,
    borderRadius: Theme.borderRadius.lg,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Theme.colors.surface,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    ...Theme.shadows.sm,
  },
  obstacleInfo: {
    flex: 1,
  },
  obstacleTitle: {
    ...Theme.typography.h6,
    marginBottom: Theme.spacing.xs,
  },
  obstacleDescription: {
    ...Theme.typography.bodySmall,
    marginBottom: Theme.spacing.xs,
    color: Theme.colors.textSecondary,
  },
  obstacleLocation: {
    ...Theme.typography.small,
    color: Theme.colors.info,
    marginTop: Theme.spacing.xs,
  },
  deleteButton: {
    padding: Theme.spacing.sm,
    backgroundColor: Theme.colors.danger,
    borderRadius: Theme.borderRadius.md,
    minWidth: 40,
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    ...Theme.shadows.sm,
  },
  deleteButtonText: {
    fontSize: 16,
    color: 'white',
  },
});