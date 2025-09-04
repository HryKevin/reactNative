import ContactCard from '@/components/ContactCard';
import Header from '@/components/Header';
import { Theme } from '@/constants/Theme';
import { Contact } from '@/models/Obstacle';
import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

const fixedContacts: Contact[] = [
  {
    id: '1',
    name: 'Service Feux Tricolores',
    phone: '01 23 45 67 89',
    description: 'Démontage des feux tricolores',
    icon: '🚦'
  },
  {
    id: '2', 
    name: 'Service Routes',
    phone: '01 23 45 67 90',
    description: 'Coupure de routes et déviations',
    icon: '🛣️'
  },
  {
    id: '3',
    name: 'SNCF Réseau',
    phone: '3635',
    description: 'Traversée de voies ferrées',
    icon: '🚂'
  },
  {
    id: '4',
    name: 'EDF Réseau',
    phone: '09 69 32 15 15',
    description: 'Lignes électriques à démonter',
    icon: '⚡'
  },
  {
    id: '5',
    name: 'Orange Réseau',
    phone: '1014',
    description: 'Lignes téléphoniques à déplacer',
    icon: '📞'
  },
  {
    id: '6',
    name: 'Gendarmerie',
    phone: '17',
    description: 'Escorte et sécurité routière',
    icon: '🚔'
  },
  {
    id: '7',
    name: 'Pompiers',
    phone: '18',
    description: 'Urgences et secours',
    icon: '🚒'
  },
  {
    id: '8',
    name: 'SAMU',
    phone: '15',
    description: 'Urgences médicales',
    icon: '🚑'
  },
  {
    id: '9',
    name: 'DDE (Direction Départementale)',
    phone: '04 XX XX XX XX',
    description: 'Autorisations de circulation',
    icon: '🏛️'
  },
  {
    id: '10',
    name: 'Contact Urgence Transport',
    phone: '01 23 45 67 92',
    description: 'Personne à appeler en urgence',
    icon: '📱'
  }
];

export default function ContactsScreen() {
  const insets = useSafeAreaInsets();
  
  return (
    <SafeAreaView style={styles.container}>
      <Header 
        title="Contacts" 
        subtitle="Transport Exceptionnel" 
        icon="📞" 
      />

      <View style={[styles.contactsContainer, { 
        marginTop: Theme.spacing.lg,
        marginBottom: insets.bottom + Theme.spacing.lg 
      }]}>
        <FlatList
          data={fixedContacts}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContainer}
          renderItem={({ item }) => (
            <View style={styles.contactWrapper}>
              <ContactCard contact={item} />
            </View>
          )}
        />
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  contactsContainer: {
    flex: 1,
    paddingHorizontal: Theme.spacing.md,
    paddingTop: Theme.spacing.lg,
  },
  listContainer: {
    paddingBottom: Theme.spacing.xl,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: Theme.spacing.md,
  },
  contactWrapper: {
    flex: 1,
    marginHorizontal: Theme.spacing.xs,
  },
});