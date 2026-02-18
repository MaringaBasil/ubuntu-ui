import React, { useMemo, useState } from 'react';
import { Alert, ScrollView, Share, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from '../components/Icon';
import ScreenBackdrop from '../components/ScreenBackdrop';
import { useLanguage } from '../context/LanguageContext';
import theme from '../theme';

const HealthRecordsScreen = () => {
  const { t } = useLanguage();
  const [lastUpdated, setLastUpdated] = useState('2026-01-28 09:12');
  const [syncStatus, setSyncStatus] = useState(t('recordsSynced'));

  const visits = [
    { id: 'v1', date: '2026-01-04', clinic: 'Soweto Community Clinic', reason: 'Routine checkup', outcome: 'Follow-up in 6 months' },
    { id: 'v2', date: '2025-12-12', clinic: 'Johannesburg Central Hospital', reason: 'Lab results', outcome: 'All clear' },
    { id: 'v3', date: '2025-10-01', clinic: 'Mobile Health Unit', reason: 'Vaccination', outcome: 'Updated records' },
  ];

  const medications = [
    { name: 'Atorvastatin', dosage: '10mg nightly' },
    { name: 'Vitamin D', dosage: '1000 IU daily' },
  ];

  const allergies = ['Penicillin', 'Peanuts'];

  const immunizations = [
    { name: 'Influenza', date: '2025-10-01' },
    { name: 'COVID-19 booster', date: '2025-09-10' },
  ];

  const careTeam = [
    { name: 'Dr. Maseko', role: 'Primary physician' },
    { name: 'Nurse Dlamini', role: 'Clinic coordinator' },
  ];

  const accessLogs = [
    { id: 'l1', entity: 'National Health', action: 'Record refresh', date: '2026-01-28 09:12' },
    { id: 'l2', entity: 'Ubuntu Wallet', action: 'Local encryption', date: '2026-01-28 09:12' },
    { id: 'l3', entity: 'Soweto Clinic', action: 'Visit update', date: '2026-01-04 13:20' },
  ];

  const dataSources = ['National Health Registry', 'Soweto Community Clinic', 'Johannesburg Central Hospital'];

  const handleSync = () => {
    const now = new Date();
    const stamp = `${now.toISOString().split('T')[0]} ${now.toTimeString().slice(0, 5)}`;
    setLastUpdated(stamp);
    setSyncStatus(t('syncScheduled'));
    setTimeout(() => {
      setSyncStatus(t('recordsSynced'));
      Alert.alert(t('healthRecordsTitle'), 'Your health records are up to date.');
    }, 1000);
  };

  const handleShare = async () => {
    try {
      await Share.share({
        title: t('healthRecordsTitle'),
        message: JSON.stringify({ lastUpdated, visits, medications, allergies, immunizations }, null, 2),
      });
    } catch (error) {
      Alert.alert(t('healthRecordsTitle'), t('exportFailed'));
    }
  };

  const summaryChips = useMemo(
    () => [
      { label: t('lastUpdated'), value: lastUpdated },
      { label: t('serviceStatus'), value: syncStatus },
      { label: t('availableOffline'), value: 'Yes' },
    ],
    [lastUpdated, syncStatus, t]
  );

  return (
    <View style={styles.container}>
      <ScreenBackdrop />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>{t('healthRecordsTitle')}</Text>
        <Text style={styles.subtitle}>{t('healthRecordsSubtitle')}</Text>

        <View style={styles.summaryCard}>
          {summaryChips.map(chip => (
            <View key={chip.label} style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>{chip.label}</Text>
              <Text style={styles.summaryValue}>{chip.value}</Text>
            </View>
          ))}
        </View>

        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.actionButton} onPress={handleSync}>
            <Icon name="sync" size={18} color={theme.colors.accent} />
            <Text style={styles.actionText}>{t('syncNow')}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton} onPress={handleShare}>
            <Icon name="share-variant" size={18} color={theme.colors.accent} />
            <Text style={styles.actionText}>{t('shareRecord')}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Visit history</Text>
          {visits.map(visit => (
            <View key={visit.id} style={styles.listRow}>
              <View style={styles.listIcon}>
                <Icon name="hospital-box-outline" size={18} color={theme.colors.accent} />
              </View>
              <View style={styles.listBody}>
                <Text style={styles.listTitle}>{visit.clinic}</Text>
                <Text style={styles.listMeta}>{visit.date} - {visit.reason}</Text>
                <Text style={styles.listMeta}>{visit.outcome}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Medications</Text>
          {medications.map(item => (
            <View key={item.name} style={styles.simpleRow}>
              <Text style={styles.simpleLabel}>{item.name}</Text>
              <Text style={styles.simpleValue}>{item.dosage}</Text>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Allergies</Text>
          {allergies.map(item => (
            <Text key={item} style={styles.badge}>
              {item}
            </Text>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Immunizations</Text>
          {immunizations.map(item => (
            <View key={item.name} style={styles.simpleRow}>
              <Text style={styles.simpleLabel}>{item.name}</Text>
              <Text style={styles.simpleValue}>{item.date}</Text>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Care team</Text>
          {careTeam.map(item => (
            <View key={item.name} style={styles.simpleRow}>
              <Text style={styles.simpleLabel}>{item.name}</Text>
              <Text style={styles.simpleValue}>{item.role}</Text>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>{t('dataSources')}</Text>
          {dataSources.map(source => (
            <View key={source} style={styles.simpleRow}>
              <Text style={styles.simpleLabel}>{source}</Text>
              <Text style={styles.simpleValue}>{t('serviceConnected')}</Text>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>{t('accessLogs')}</Text>
          {accessLogs.map(log => (
            <View key={log.id} style={styles.listRow}>
              <View style={styles.listIcon}>
                <Icon name="shield-check-outline" size={18} color={theme.colors.secondary} />
              </View>
              <View style={styles.listBody}>
                <Text style={styles.listTitle}>{log.entity}</Text>
                <Text style={styles.listMeta}>{log.action}</Text>
              </View>
              <Text style={styles.listStamp}>{log.date}</Text>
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
  summaryCard: {
    marginTop: theme.spacing.large,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.medium,
    padding: theme.spacing.medium,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  summaryItem: {
    paddingVertical: 6,
  },
  summaryLabel: {
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  summaryValue: {
    marginTop: 4,
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
    fontSize: theme.fontSizes.medium,
  },
  actionRow: {
    marginTop: theme.spacing.medium,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingVertical: 10,
    backgroundColor: theme.colors.white,
    marginRight: theme.spacing.small,
  },
  actionText: {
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
  cardTitle: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
    fontSize: theme.fontSizes.large,
    marginBottom: theme.spacing.small,
  },
  listRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: theme.spacing.small,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  listIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: theme.colors.white,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.small,
  },
  listBody: {
    flex: 1,
  },
  listTitle: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
  },
  listMeta: {
    marginTop: 2,
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
  },
  listStamp: {
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
  },
  simpleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  simpleLabel: {
    fontFamily: theme.fonts.body,
    color: theme.colors.text,
  },
  simpleValue: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    backgroundColor: 'rgba(255,215,0,0.2)',
    color: theme.colors.accent,
    fontFamily: theme.fonts.heading,
    marginBottom: theme.spacing.small,
  },
});

export default HealthRecordsScreen;
