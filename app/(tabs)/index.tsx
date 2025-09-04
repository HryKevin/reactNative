import Header from '@/components/Header';
import ObstacleCard from '@/components/ObstacleCard';
import { Theme } from '@/constants/Theme';
import { Obstacle } from '@/models/Obstacle';
import { StorageService } from '@/services/StorageService';
import { Link, useFocusEffect } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const [obstacles, setObstacles] = useState<Obstacle[]>([]);
  const [loading, setLoading] = useState(true);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    loadObstacles();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadObstacles();
    }, [])
  );

  const loadObstacles = async () => {
    try {
      setLoading(true);
      const loadedObstacles = await StorageService.loadObstacles();
      setObstacles(loadedObstacles);
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de charger les obstacles');
    } finally {
      setLoading(false);
    }
  };

  const deleteObstacle = (id: string) => {
    if (Platform.OS === 'web') {
      if (window.confirm('Êtes-vous sûr de vouloir supprimer cet obstacle ?')) {
        handleDelete(id);
      }
    } else {
      Alert.alert(
        'Supprimer l\'obstacle',
        'Êtes-vous sûr de vouloir supprimer cet obstacle ?',
        [
          { text: 'Annuler', style: 'cancel' },
          { 
            text: 'Supprimer', 
            style: 'destructive',
            onPress: () => handleDelete(id)
          }
        ]
      );
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await StorageService.removeObstacle(id);
      setObstacles(prevObstacles => prevObstacles.filter(obstacle => obstacle.id !== id));
    } catch (error) {
      if (Platform.OS === 'web') {
        window.alert('Erreur: Impossible de supprimer l\'obstacle');
      } else {
        Alert.alert('Erreur', 'Impossible de supprimer l\'obstacle');
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header 
        title="Transport" 
        subtitle="Gestion des Obstacles" 
        icon="🚛" 
      />

      <View style={[styles.addSection, { marginTop: Theme.spacing.lg }]}>
        <Link href="./add-obstacle" asChild>
          <TouchableOpacity style={styles.addButton}>
            <View style={styles.addButtonContent}>
              <Text style={styles.addButtonIcon}>+</Text>
              <Text style={styles.addButtonText}>Ajouter un Nouvel Obstacle</Text>
            </View>
          </TouchableOpacity>
        </Link>
      </View>
      
      <View style={[styles.obstaclesSection, { 
        marginBottom: insets.bottom + Theme.spacing.lg 
      }]}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Liste des Obstacles ({obstacles.length})</Text>
        </View>
        
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={Theme.colors.primary} />
            <Text style={styles.loadingText}>Chargement des obstacles...</Text>
          </View>
        ) : (
          <View style={styles.obstaclesContainer}>
            <FlatList
              data={obstacles}
              renderItem={({ item }) => (
                <ObstacleCard obstacle={item} onDelete={deleteObstacle} />
              )}
              keyExtractor={(item) => item.id}
              style={styles.list}
              showsVerticalScrollIndicator={false}
              ListEmptyComponent={
                <View style={styles.emptyContainer}>
                  <Text style={styles.emptyIcon}>🚧</Text>
                  <Text style={styles.emptyTitle}>Aucun obstacle</Text>
                  <Text style={styles.emptyText}>Ajoutez votre premier obstacle pour commencer</Text>
                </View>
              }
            />
          </View>
        )}
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  addSection: {
    marginHorizontal: Theme.spacing.lg,
  },
  addButton: {
    backgroundColor: Theme.colors.success,
    borderRadius: Theme.borderRadius.xl,
    ...Theme.shadows.medium,
  },
  addButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.lg,
  },
  addButtonIcon: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Theme.colors.white,
    marginRight: Theme.spacing.md,
  },
  addButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Theme.colors.white,
  },
  obstaclesSection: {
    flex: 1,
    marginTop: Theme.spacing.xl,
    marginHorizontal: Theme.spacing.lg,
    backgroundColor: Theme.colors.surface,
    borderRadius: Theme.borderRadius.xl,
    padding: Theme.spacing.lg,
    ...Theme.shadows.medium,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Theme.colors.dark,
  },
  obstaclesContainer: {
    flex: 1,
  },
  list: {
    flex: 1,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Theme.spacing.xxl,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: Theme.spacing.md,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Theme.colors.dark,
    marginBottom: Theme.spacing.sm,
  },
  emptyText: {
    fontSize: 14,
    color: Theme.colors.secondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Theme.spacing.xxl,
  },
  loadingText: {
    fontSize: 14,
    color: Theme.colors.secondary,
    marginTop: Theme.spacing.md,
  },
});