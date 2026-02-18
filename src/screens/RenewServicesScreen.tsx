import React, { useMemo, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from '../components/Icon';
import ScreenBackdrop from '../components/ScreenBackdrop';
import { useLanguage } from '../context/LanguageContext';
import theme from '../theme';

type RenewalStatus = 'ready' | 'inProgress' | 'requested' | 'complete';

const RenewServicesScreen = ({ navigation }) => {
  const { t } = useLanguage();
  const [services, setServices] = useState([
    {
      id: 'sassa',
      title: 'SASSA Status',
      provider: 'Social Development',
      nextRenewal: '2026-02-15',
      lastRenewed: '2025-11-20',
      status: 'ready' as RenewalStatus,
      statusLabel: t('serviceActive'),
    },
    {
      id: 'health',
      titleKey: 'healthRecordsTitle',
      provider: 'National Health',
      nextRenewal: '2026-03-08',
      lastRenewed: '2025-12-02',
      status: 'requested' as RenewalStatus,
      statusLabel: t('recordsSynced'),
      actionLabel: t('syncNow'),
      route: 'HealthRecords',
      mode: 'local',
    },
    {
      id: 'jobs',
      titleKey: 'jobCredentialsTitle',
      provider: 'Labour Dept.',
      nextRenewal: '2026-01-30',
      lastRenewed: '2025-10-04',
      status: 'complete' as RenewalStatus,
      statusLabel: t('serviceConnected'),
      actionLabel: t('requestUpdate'),
      route: 'JobCredentials',
      mode: 'local',
    },
    {
      id: 'education',
      title: 'Education Records',
      provider: 'Education Dept.',
      nextRenewal: '2026-04-15',
      lastRenewed: '2025-12-18',
      status: 'ready' as RenewalStatus,
      statusLabel: t('serviceConnected'),
      actionLabel: t('startRequest'),
      route: 'ServiceDetails',
      mode: 'local',
      details: {
        title: 'Education Records',
        subtitle: 'Exam results and enrollment history',
        provider: 'Education Dept.',
        status: t('serviceConnected'),
        description: 'Request academic records and verification letters.',
        requirements: ['Student number', 'National ID'],
      },
    },
    {
      id: 'housing',
      title: 'Housing Register',
      provider: 'Human Settlements',
      nextRenewal: '2026-05-02',
      lastRenewed: '2025-10-12',
      status: 'ready' as RenewalStatus,
      statusLabel: t('servicePending'),
      actionLabel: t('startRequest'),
      route: 'ServiceDetails',
      mode: 'local',
      details: {
        title: 'Housing Register',
        subtitle: 'Subsidy tracking',
        provider: 'Human Settlements',
        status: t('servicePending'),
        description: 'Confirm housing registration and update household details.',
        requirements: ['National ID', 'Household details'],
      },
    },
    {
      id: 'passport',
      titleKey: 'passportRenewal',
      provider: 'Home Affairs',
      nextRenewal: '2030-02-10',
      lastRenewed: '2025-08-12',
      status: 'ready' as RenewalStatus,
      mode: 'online',
      route: 'TravelRenewal',
      params: { type: 'passport', expiresOn: '2030-02-10' },
      expiresOn: '2030-02-10',
    },
    {
      id: 'visa',
      titleKey: 'visaRenewal',
      provider: 'Home Affairs',
      nextRenewal: '2026-06-30',
      lastRenewed: '2025-12-08',
      status: 'ready' as RenewalStatus,
      mode: 'online',
      route: 'TravelRenewal',
      params: { type: 'visa', expiresOn: '2026-06-30' },
      expiresOn: '2026-06-30',
    },
    {
      id: 'license',
      titleKey: 'licenseRenewal',
      provider: 'Road Traffic Dept.',
      nextRenewal: '2026-11-01',
      lastRenewed: '2023-11-01',
      status: 'ready' as RenewalStatus,
      mode: 'online',
      route: 'TravelRenewal',
      params: { type: 'license', expiresOn: '2026-11-01' },
      expiresOn: '2026-11-01',
    },
    {
      id: 'birth',
      titleKey: 'birthCertificateRenewal',
      provider: 'Home Affairs',
      nextRenewal: null,
      lastRenewed: '1990-12-31',
      status: 'ready' as RenewalStatus,
      mode: 'online',
      route: 'TravelRenewal',
      params: { type: 'birth', expiresOn: null },
      expiresOn: null,
    },
  ]);

  const getStatusLabel = (service) => {
    if (service.statusLabel) return service.statusLabel;
    if (service.status === 'inProgress') return t('renewalInProgress');
    if (service.status === 'requested') return t('renewalRequested');
    if (service.status === 'complete') return t('renewalComplete');
    return service.mode === 'online' ? t('renewOnline') : t('renewNow');
  };

  const getActionLabel = (service) => {
    if (service.actionLabel) return service.actionLabel;
    if (service.status === 'inProgress') return t('renewalInProgress');
    if (service.status === 'requested') return t('renewalRequested');
    if (service.status === 'complete') return t('renewalComplete');
    return service.mode === 'online' ? t('renewOnline') : t('renewNow');
  };

  const getStatusTone = (status: RenewalStatus) => {
    if (status === 'complete') return theme.colors.secondary;
    if (status === 'requested') return theme.colors.primary;
    if (status === 'inProgress') return theme.colors.accent;
    return theme.colors.border;
  };

  const daysUntil = (dateValue?: string | null) => {
    if (!dateValue) return null;
    const parsed = new Date(dateValue);
    if (Number.isNaN(parsed.getTime())) return null;
    const diff = parsed.getTime() - Date.now();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  const expirySummary = useMemo(() => {
    let expiringSoon = 0;
    let expired = 0;
    services.forEach(service => {
      const daysLeft = daysUntil(service.expiresOn);
      if (daysLeft === null) return;
      if (daysLeft <= 0) {
        expired += 1;
      } else if (daysLeft <= 30) {
        expiringSoon += 1;
      }
    });
    return { expiringSoon, expired };
  }, [services]);

  const onlineServices = services.filter(service => service.mode === 'online');
  const localServices = services.filter(service => service.mode !== 'online');

  const handleRenew = (service) => {
    const serviceId = service.id;
    if (service.route) {
      navigation.navigate(service.route, service.params || service.details || {});
      return;
    }
    if (service.mode === 'online') {
      navigation.navigate('TravelRenewal', { type: service.type, expiresOn: service.expiresOn });
      return;
    }
    setServices(prev =>
      prev.map(item =>
        item.id === serviceId ? { ...item, status: 'inProgress' } : item
      )
    );
    setTimeout(() => {
      const today = new Date().toISOString().split('T')[0];
      setServices(prev =>
        prev.map(item =>
          item.id === serviceId
            ? { ...item, status: 'requested', lastRenewed: today, nextRenewal: 'Pending' }
            : item
        )
      );
      Alert.alert(t('renewSuccessTitle'), t('renewSuccessBody'));
    }, 900);
  };

  const renderServiceCard = (service) => {
    const isBusy = service.status === 'inProgress';
    const daysLeft = daysUntil(service.expiresOn);
    const expiryLabel = service.expiresOn ? t('expiresOn', { date: service.expiresOn }) : t('noExpiry');
    return (
      <View key={service.id} style={styles.serviceCard}>
        <View style={styles.serviceHeader}>
          <View style={styles.serviceInfo}>
            <Text style={styles.serviceTitle}>
              {service.titleKey ? t(service.titleKey) : service.title}
            </Text>
            <Text style={styles.serviceProvider}>{service.provider}</Text>
          </View>
          <View style={[styles.statusPill, { borderColor: getStatusTone(service.status) }]}>
            <Text style={styles.statusText}>{getStatusLabel(service)}</Text>
          </View>
        </View>

        <View style={styles.metaRow}>
          <View>
            <Text style={styles.metaLabel}>{t('lastRenewed')}</Text>
            <Text style={styles.metaValue}>{service.lastRenewed}</Text>
          </View>
          <View>
            <Text style={styles.metaLabel}>{t('nextRenewal')}</Text>
            <Text style={styles.metaValue}>{service.nextRenewal || t('noExpiry')}</Text>
          </View>
          <View>
            <Text style={styles.metaLabel}>{t('expiryStatus')}</Text>
            <Text style={[styles.metaValue, daysLeft !== null && daysLeft <= 0 && styles.expiredValue]}>
              {expiryLabel}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.renewButton, isBusy && styles.renewButtonDisabled]}
          onPress={() => handleRenew(service)}
          disabled={isBusy}
        >
          <Icon name="autorenew" size={18} color={theme.colors.accent} />
          <Text style={styles.renewButtonText}>
            {isBusy ? t('renewalInProgress') : getActionLabel(service)}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <ScreenBackdrop />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>{t('renewServices')}</Text>

        <View style={styles.summaryCard}>
          <View style={styles.summaryIcon}>
            <Icon name="refresh" size={26} color={theme.colors.accent} />
          </View>
          <View style={styles.summaryText}>
            <Text style={styles.summaryTitle}>{t('renewalOverview')}</Text>
            <Text style={styles.summarySubtitle}>
              {services.length} {t('activeServices')} linked to your wallet.
            </Text>
          </View>
        </View>

        <View style={styles.summaryStats}>
          <View style={styles.statPill}>
            <Text style={styles.statValue}>{expirySummary.expiringSoon}</Text>
            <Text style={styles.statLabel}>{t('expiringSoon')}</Text>
          </View>
          <View style={styles.statPillLast}>
            <Text style={styles.statValue}>{expirySummary.expired}</Text>
            <Text style={styles.statLabel}>{t('expired')}</Text>
          </View>
        </View>

        {onlineServices.length > 0 && (
          <View style={styles.sectionBlock}>
            <Text style={styles.sectionLabel}>{t('onlineRenewals')}</Text>
            {onlineServices.map(renderServiceCard)}
          </View>
        )}
        {localServices.length > 0 && (
          <View style={styles.sectionBlock}>
            <Text style={styles.sectionLabel}>{t('localServices')}</Text>
            {localServices.map(renderServiceCard)}
          </View>
        )}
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
    marginBottom: theme.spacing.medium,
  },
  summaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.medium,
    padding: theme.spacing.medium,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: theme.spacing.large,
  },
  summaryIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,215,0,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryText: {
    marginLeft: theme.spacing.medium,
  },
  summaryTitle: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
    fontSize: theme.fontSizes.medium,
  },
  summarySubtitle: {
    marginTop: 4,
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
  },
  summaryStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.large,
  },
  statPill: {
    flex: 1,
    padding: theme.spacing.small,
    borderRadius: 16,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: 'center',
    marginRight: theme.spacing.small,
  },
  statPillLast: {
    flex: 1,
    padding: theme.spacing.small,
    borderRadius: 16,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: 'center',
  },
  statValue: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
    fontSize: theme.fontSizes.large,
  },
  statLabel: {
    marginTop: 4,
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
  },
  sectionBlock: {
    marginBottom: theme.spacing.large,
  },
  sectionLabel: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.muted,
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontSize: theme.fontSizes.small,
    marginBottom: theme.spacing.small,
  },
  serviceCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.medium,
    padding: theme.spacing.medium,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: theme.spacing.medium,
  },
  serviceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  serviceInfo: {
    flex: 1,
  },
  serviceTitle: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
    fontSize: theme.fontSizes.medium,
  },
  serviceProvider: {
    marginTop: 4,
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
  },
  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
  },
  statusText: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
    fontSize: theme.fontSizes.small,
  },
  metaRow: {
    marginTop: theme.spacing.small,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metaLabel: {
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
  },
  metaValue: {
    marginTop: 4,
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
    fontSize: theme.fontSizes.small,
  },
  expiredValue: {
    color: theme.colors.danger,
  },
  renewButton: {
    marginTop: theme.spacing.medium,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingVertical: 10,
    backgroundColor: theme.colors.white,
  },
  renewButtonDisabled: {
    opacity: 0.6,
  },
  renewButtonText: {
    marginLeft: 6,
    fontFamily: theme.fonts.heading,
    color: theme.colors.accent,
  },
});

export default RenewServicesScreen;
