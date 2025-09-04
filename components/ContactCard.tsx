import { Theme } from '@/constants/Theme';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Contact } from '../models/Obstacle';

interface ContactCardProps {
  contact: Contact;
}

export default function ContactCard({ contact }: ContactCardProps) {
  return (
    <View style={styles.contactCard}>
      <Text style={styles.contactName}>{contact.name}</Text>
      <Text style={styles.contactPhone}>{contact.phone}</Text>
      <Text style={styles.contactType}>{contact.type}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contactCard: {
    backgroundColor: Theme.colors.surface,
    padding: Theme.spacing.md,
    marginRight: Theme.spacing.sm,
    borderRadius: Theme.borderRadius.lg,
    minWidth: 150,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    ...Theme.shadows.sm,
  },
  contactName: {
    ...Theme.typography.h6,
    marginBottom: Theme.spacing.xs,
  },
  contactPhone: {
    ...Theme.typography.small,
    color: Theme.colors.primary,
    marginBottom: Theme.spacing.xs,
  },
  contactType: {
    ...Theme.typography.small,
    color: Theme.colors.textMuted,
    textTransform: 'capitalize',
  },
});