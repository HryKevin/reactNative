import Header from '@/components/Header';
import { Theme } from '@/constants/Theme';
import { StorageService } from '@/services/StorageService';
import * as Location from 'expo-location';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

export default function AddObstacleScreen() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const insets = useSafeAreaInsets();

  const getCurrentLocation = async () => {
    try {
      setLoading(true);
      
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        if (Platform.OS === 'web') {
          window.alert('Erreur: Permission de localisation refusée');
        } else {
          Alert.alert('Erreur', 'Permission de localisation refusée');
        }
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      setLatitude(location.coords.latitude);
      setLongitude(location.coords.longitude);
      
      if (Platform.OS === 'web') {
        window.alert('Succès: Position GPS récupérée avec succès');
      } else {
        Alert.alert('Succès', 'Position GPS récupérée avec succès');
      }
    } catch (error) {
      if (Platform.OS === 'web') {
        window.alert('Erreur: Impossible d\'obtenir la position GPS');
      } else {
        Alert.alert('Erreur', 'Impossible d\'obtenir la position GPS');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!name.trim()) {
      if (Platform.OS === 'web') {
        window.alert('Erreur: Le nom de l\'obstacle est requis');
      } else {
        Alert.alert('Erreur', 'Le nom de l\'obstacle est requis');
      }
      return;
    }

    try {
      setLoading(true);
      
      const newObstacle = {
        id: Date.now().toString(),
        title: name.trim(),
        description: description.trim(),
        photoUri: undefined,
        latitude: latitude || undefined,
        longitude: longitude || undefined,
        createdAt: new Date()
      };

      await StorageService.addObstacle(newObstacle);
      
      if (Platform.OS === 'web') {
        window.alert('Succès: Obstacle ajouté avec succès');
        router.push('./');
      } else {
        Alert.alert('Succès', 'Obstacle ajouté avec succès', [
          { text: 'OK', onPress: () => router.push('./') }
        ]);
      }
    } catch (error) {
      if (Platform.OS === 'web') {
        window.alert('Erreur: Impossible de sauvegarder l\'obstacle');
      } else {
        Alert.alert('Erreur', 'Impossible de sauvegarder l\'obstacle');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <Header 
          title="Nouvel Obstacle" 
          subtitle="Transport Exceptionnel" 
          icon="🚧" 
        />

        <View style={styles.formContainer}>
          <View style={styles.stepContainer}>
            <View style={styles.stepHeader}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>1</Text>
              </View>
              <Text style={styles.stepTitle}>Informations de base</Text>
            </View>
            
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Nom de l'obstacle *</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  value={name}
                  onChangeText={setName}
                  placeholder="Ex: Feu tricolore à démonter"
                  placeholderTextColor={Theme.colors.textMuted}
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Description</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={[styles.input, styles.textArea]}
                  value={description}
                  onChangeText={setDescription}
                  placeholder="Décrivez l'obstacle en détail..."
                  placeholderTextColor={Theme.colors.textMuted}
                  multiline
                  numberOfLines={4}
                />
              </View>
            </View>
          </View>

          <View style={styles.stepContainer}>
            <View style={styles.stepHeader}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>2</Text>
              </View>
              <Text style={styles.stepTitle}>Localisation</Text>
            </View>
            
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Adresse ou lieu</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  value={location}
                  onChangeText={setLocation}
                  placeholder="Ex: Route Nationale 7, km 45"
                  placeholderTextColor={Theme.colors.textMuted}
                />
              </View>
            </View>
          </View>

          <View style={styles.stepContainer}>
            <View style={styles.stepHeader}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>3</Text>
              </View>
              <Text style={styles.stepTitle}>Coordonnées GPS (Optionnel)</Text>
            </View>
            
            <View style={styles.gpsSection}>
              <TouchableOpacity 
                style={styles.gpsButton} 
                onPress={getCurrentLocation}
                disabled={loading}
              >
                <View style={styles.gpsButtonContent}>
                  <Text style={styles.gpsIcon}>📍</Text>
                  <View style={styles.gpsTextContainer}>
                    <Text style={styles.gpsButtonText}>
                      {loading ? 'Récupération en cours...' : 'Obtenir ma position GPS'}
                    </Text>
                    <Text style={styles.gpsButtonSubtext}>
                      Utilise le GPS de votre appareil
                    </Text>
                  </View>
                  {loading && <ActivityIndicator size="small" color={Theme.colors.white} />}
                </View>
              </TouchableOpacity>

              <View style={styles.coordinatesGrid}>
                <View style={styles.coordinateInput}>
                  <Text style={styles.coordinateLabel}>Latitude</Text>
                  <View style={styles.inputWrapper}>
                    <TextInput
                      style={styles.coordinateInputField}
                      value={latitude?.toString() || ''}
                      onChangeText={(text) => setLatitude(text ? parseFloat(text) : null)}
                      placeholder="Ex: 48.8566"
                      placeholderTextColor={Theme.colors.textMuted}
                      keyboardType="numeric"
                    />
                  </View>
                </View>

                <View style={styles.coordinateInput}>
                  <Text style={styles.coordinateLabel}>Longitude</Text>
                  <View style={styles.inputWrapper}>
                    <TextInput
                      style={styles.coordinateInputField}
                      value={longitude?.toString() || ''}
                      onChangeText={(text) => setLongitude(text ? parseFloat(text) : null)}
                      placeholder="Ex: 2.3522"
                      placeholderTextColor={Theme.colors.textMuted}
                      keyboardType="numeric"
                    />
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>

        <View style={[styles.actionsContainer, { 
          marginTop: Theme.spacing.lg,
          marginBottom: insets.bottom + Theme.spacing.lg 
        }]}>
          <TouchableOpacity 
            style={styles.cancelButton}
            onPress={() => router.back()}
          >
            <Text style={styles.cancelButtonText}>Annuler</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.saveButton, loading && styles.saveButtonDisabled]}
            onPress={handleSave}
            disabled={loading}
          >
            <View style={styles.saveButtonContent}>
              {loading ? (
                <ActivityIndicator size="small" color={Theme.colors.white} />
              ) : (
                <Text style={styles.saveButtonIcon}>💾</Text>
              )}
              <Text style={styles.saveButtonText}>
                {loading ? 'Sauvegarde...' : 'Sauvegarder'}
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  scrollView: {
    flex: 1,
  },
  formContainer: {
    paddingHorizontal: Theme.spacing.lg,
    paddingTop: Theme.spacing.xl,
  },
  stepContainer: {
    marginBottom: Theme.spacing.xxl,
    backgroundColor: Theme.colors.surface,
    borderRadius: Theme.borderRadius.xl,
    padding: Theme.spacing.lg,
    ...Theme.shadows.medium,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Theme.spacing.lg,
    paddingBottom: Theme.spacing.md,
    borderBottomWidth: 2,
    borderBottomColor: Theme.colors.light,
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Theme.spacing.md,
  },
  stepNumberText: {
    color: Theme.colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  stepTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Theme.colors.dark,
  },
  inputGroup: {
    marginBottom: Theme.spacing.lg,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: Theme.colors.dark,
    marginBottom: Theme.spacing.sm,
  },
  inputWrapper: {
    backgroundColor: Theme.colors.white,
    borderRadius: Theme.borderRadius.lg,
    borderWidth: 2,
    borderColor: Theme.colors.light,
    ...Theme.shadows.sm,
  },
  input: {
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.md,
    fontSize: 16,
    color: Theme.colors.dark,
    minHeight: 50,
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  gpsSection: {
    gap: Theme.spacing.lg,
  },
  gpsButton: {
    backgroundColor: Theme.colors.info,
    borderRadius: Theme.borderRadius.lg,
    ...Theme.shadows.medium,
  },
  gpsButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Theme.spacing.lg,
  },
  gpsIcon: {
    fontSize: 24,
    marginRight: Theme.spacing.md,
  },
  gpsTextContainer: {
    flex: 1,
  },
  gpsButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Theme.colors.white,
    marginBottom: Theme.spacing.xs,
  },
  gpsButtonSubtext: {
    fontSize: 14,
    color: Theme.colors.white,
    opacity: 0.8,
  },
  coordinatesGrid: {
    flexDirection: 'row',
    gap: Theme.spacing.md,
  },
  coordinateInput: {
    flex: 1,
  },
  coordinateLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Theme.colors.dark,
    marginBottom: Theme.spacing.sm,
  },
  coordinateInputField: {
    backgroundColor: Theme.colors.white,
    borderRadius: Theme.borderRadius.lg,
    borderWidth: 2,
    borderColor: Theme.colors.light,
    paddingHorizontal: Theme.spacing.md,
    paddingVertical: Theme.spacing.sm,
    fontSize: 14,
    color: Theme.colors.dark,
    ...Theme.shadows.sm,
  },
  actionsContainer: {
    flexDirection: 'row',
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.xl,
    gap: Theme.spacing.md,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: Theme.colors.light,
    borderRadius: Theme.borderRadius.lg,
    paddingVertical: Theme.spacing.lg,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Theme.colors.border,
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Theme.colors.secondary,
  },
  saveButton: {
    flex: 2,
    backgroundColor: Theme.colors.success,
    borderRadius: Theme.borderRadius.lg,
    paddingVertical: Theme.spacing.lg,
    ...Theme.shadows.medium,
  },
  saveButtonDisabled: {
    opacity: 0.6,
  },
  saveButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButtonIcon: {
    fontSize: 18,
    marginRight: Theme.spacing.sm,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Theme.colors.white,
  },
});