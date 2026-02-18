import React, { useMemo, useState } from 'react';
import { Alert, ScrollView, Share, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from '../components/Icon';
import ScreenBackdrop from '../components/ScreenBackdrop';
import { useLanguage } from '../context/LanguageContext';
import theme from '../theme';

const JobCredentialsScreen = () => {
  const { t } = useLanguage();
  const [credentials, setCredentials] = useState([
    {
      id: 'cred-1',
      title: 'Construction Safety - Level 2',
      issuer: 'Johannesburg Skills Council',
      status: 'verified',
      updatedAt: '2026-01-18',
    },
    {
      id: 'cred-2',
      title: 'Forklift Operator License',
      issuer: 'Transport Training Institute',
      status: 'verified',
      updatedAt: '2025-12-12',
    },
    {
      id: 'cred-3',
      title: 'Workplace Readiness',
      issuer: 'YouthWorks',
      status: 'pending',
      updatedAt: '2026-01-24',
    },
  ]);

  const accessLogs = [
    { id: 'a1', entity: 'Ubuntu Wallet', action: 'Credential refreshed', date: '2026-01-28 10:14' },
    { id: 'a2', entity: 'Mzansi Logistics', action: 'Credential shared', date: '2026-01-20 09:30' },
    { id: 'a3', entity: 'Labour Dept.', action: 'Issuer sync', date: '2026-01-18 14:05' },
  ];

  const dataSources = ['Labour Dept. Registry', 'Johannesburg Skills Council', 'Transport Training Institute'];

  const statusTone = (status: string) => {
    if (status === 'verified') return theme.colors.secondary;
    if (status === 'pending') return theme.colors.primary;
    return theme.colors.border;
  };

  const statusLabel = (status: string) => {
    if (status === 'verified') return t('verifiedCredential');
    if (status === 'pending') return t('updateAvailable');
    return t('credentialStatus');
  };

  const handleRequestUpdate = (id: string) => {
    setCredentials(prev =>
      prev.map(item =>
        item.id === id ? { ...item, status: 'pending', updatedAt: new Date().toISOString().split('T')[0] } : item
      )
    );
    Alert.alert(t('jobCredentialsTitle'), 'Update requested. We will notify you when it is complete.');
  };

  const handleShare = async () => {
    try {
      await Share.share({
        title: t('jobCredentialsTitle'),
        message: JSON.stringify({ credentials }, null, 2),
      });
    } catch (error) {
      Alert.alert(t('jobCredentialsTitle'), t('exportFailed'));
    }
  };

  const verifiedCount = useMemo(
    () => credentials.filter(item => item.status === 'verified').length,
    [credentials]
  );

  return (
    <View style={styles.container}>
      <ScreenBackdrop />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>{t('jobCredentialsTitle')}</Text>
        <Text style={styles.subtitle}>{t('jobCredentialsSubtitle')}</Text>

        <View style={styles.summaryCard}>
          <View>
            <Text style={styles.summaryLabel}>{t('skillsVerified')}</Text>
            <Text style={styles.summaryValue}>{verifiedCount}</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View>
            <Text style={styles.summaryLabel}>{t('credentialsUpdated')}</Text>
            <Text style={styles.summaryValue}>2026-01-24</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View>
            <Text style={styles.summaryLabel}>{t('serviceStatus')}</Text>
            <Text style={styles.summaryValue}>{t('serviceConnected')}</Text>
          </View>
        </View>

        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.actionButton} onPress={handleShare}>
            <Icon name="share-variant" size={18} color={theme.colors.accent} />
            <Text style={styles.actionText}>{t('shareCredential')}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Credentials</Text>
          {credentials.map(item => (
            <View key={item.id} style={styles.credentialRow}>
              <View style={styles.credentialInfo}>
                <Text style={styles.credentialTitle}>{item.title}</Text>
                <Text style={styles.credentialMeta}>{item.issuer}</Text>
                <Text style={styles.credentialMeta}>Updated {item.updatedAt}</Text>
              </View>
              <View style={styles.credentialActions}>
                <View style={[styles.statusPill, { borderColor: statusTone(item.status) }]}>
                  <Text style={styles.statusText}>{statusLabel(item.status)}</Text>
                </View>
                <TouchableOpacity style={styles.updateButton} onPress={() => handleRequestUpdate(item.id)}>
                  <Text style={styles.updateText}>{t('requestUpdate')}</Text>
                </TouchableOpacity>
              </View>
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
            <View key={log.id} style={styles.logRow}>
              <View style={styles.logIcon}>
                <Icon name="briefcase-outline" size={16} color={theme.colors.accent} />
              </View>
              <View style={styles.logBody}>
                <Text style={styles.logTitle}>{log.entity}</Text>
                <Text style={styles.logMeta}>{log.action}</Text>
              </View>
              <Text style={styles.logStamp}>{log.date}</Text>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  summaryLabel: {
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
  },
  summaryValue: {
    marginTop: 4,
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
    fontSize: theme.fontSizes.large,
  },
  summaryDivider: {
    width: 1,
    height: 40,
    backgroundColor: theme.colors.border,
  },
  actionRow: {
    marginTop: theme.spacing.medium,
    flexDirection: 'row',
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
  credentialRow: {
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingVertical: theme.spacing.small,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  credentialInfo: {
    flex: 1,
  },
  credentialTitle: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
  },
  credentialMeta: {
    marginTop: 4,
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
  },
  credentialActions: {
    alignItems: 'flex-end',
    marginLeft: theme.spacing.small,
  },
  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    marginBottom: theme.spacing.small,
  },
  statusText: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
    fontSize: theme.fontSizes.small,
  },
  updateButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.white,
  },
  updateText: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.accent,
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
  logRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.small,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  logIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.white,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginRight: theme.spacing.small,
  },
  logBody: {
    flex: 1,
  },
  logTitle: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
  },
  logMeta: {
    marginTop: 2,
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
  },
  logStamp: {
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
  },
});

export default JobCredentialsScreen;
