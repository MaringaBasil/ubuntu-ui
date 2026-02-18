import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from '../components/Icon';
import ScreenBackdrop from '../components/ScreenBackdrop';
import theme from '../theme';

const GuardiansScreen = () => {
  const [guardians, setGuardians] = useState([
    { id: 'g1', name: 'Nomsa Dlamini', relation: 'Mother', status: 'Active' },
    { id: 'g2', name: 'Lebo Khumalo', relation: 'Brother', status: 'Active' },
    { id: 'g3', name: 'Ayanda Molefe', relation: 'Friend', status: 'Pending' },
  ]);

  const handleInvite = () => {
    const newGuardian = {
      id: `g-${Date.now()}`,
      name: 'New guardian',
      relation: 'Pending invite',
      status: 'Pending',
    };
    setGuardians(prev => [newGuardian, ...prev]);
    Alert.alert('Invite sent', 'We have sent a secure invite to your guardian.');
  };

  return (
    <View style={styles.container}>
      <ScreenBackdrop />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Trusted guardians</Text>
        <Text style={styles.subtitle}>Guardians help you recover access to your wallet.</Text>

        <TouchableOpacity style={styles.inviteButton} onPress={handleInvite}>
          <Icon name="account-plus-outline" size={20} color={theme.colors.accent} />
          <Text style={styles.inviteText}>Invite guardian</Text>
        </TouchableOpacity>

        <View style={styles.card}>
          {guardians.map(guardian => (
            <View key={guardian.id} style={styles.guardianRow}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{guardian.name.slice(0, 1)}</Text>
              </View>
              <View style={styles.guardianInfo}>
                <Text style={styles.guardianName}>{guardian.name}</Text>
                <Text style={styles.guardianMeta}>{guardian.relation}</Text>
              </View>
              <View style={[styles.statusPill, guardian.status === 'Active' ? styles.statusActive : styles.statusPending]}>
                <Text style={styles.statusText}>{guardian.status}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: theme.spacing.large,
    paddingBottom: theme.spacing.large + 12,
  },
  title: {
    fontSize: theme.fontSizes.xlarge,
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
  },
  subtitle: {
    marginTop: 6,
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
  },
  inviteButton: {
    marginTop: theme.spacing.large,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingVertical: 10,
    backgroundColor: theme.colors.white,
  },
  inviteText: {
    marginLeft: 6,
    fontFamily: theme.fonts.heading,
    color: theme.colors.accent,
  },
  card: {
    marginTop: theme.spacing.large,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.medium,
    padding: theme.spacing.medium,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  guardianRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.small,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.accent,
  },
  guardianInfo: {
    flex: 1,
    marginLeft: theme.spacing.small,
  },
  guardianName: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
  },
  guardianMeta: {
    marginTop: 2,
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
  },
  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  statusActive: {
    backgroundColor: 'rgba(26,86,50,0.14)',
  },
  statusPending: {
    backgroundColor: 'rgba(255,215,0,0.2)',
  },
  statusText: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
    fontSize: theme.fontSizes.small,
  },
});

export default GuardiansScreen;
