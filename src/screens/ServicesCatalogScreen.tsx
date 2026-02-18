import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from '../components/Icon';
import ScreenBackdrop from '../components/ScreenBackdrop';
import { useLanguage } from '../context/LanguageContext';
import theme from '../theme';

const ServicesCatalogScreen = ({ navigation }) => {
  const { t } = useLanguage();

  const primaryServices = [
    {
      key: 'vault',
      title: t('documentVault'),
      subtitle: t('documentVaultSubtitle'),
      icon: 'file-document-outline',
      status: t('serviceConnected'),
      route: 'DocumentVault',
    },
    {
      key: 'pack',
      title: t('offlineVerificationPack'),
      subtitle: t('verificationPackSubtitle'),
      icon: 'qrcode',
      status: t('serviceConnected'),
      route: 'VerificationPack',
    },
    {
      key: 'health',
      title: t('healthRecordsTitle'),
      subtitle: t('healthRecordsSubtitle'),
      icon: 'heart-pulse',
      status: t('recordsSynced'),
      route: 'HealthRecords',
    },
    {
      key: 'jobs',
      title: t('jobCredentialsTitle'),
      subtitle: t('jobCredentialsSubtitle'),
      icon: 'briefcase-outline',
      status: t('serviceConnected'),
      route: 'JobCredentials',
    },
    {
      key: 'renew',
      title: t('renewServices'),
      subtitle: 'Track renewals, replacements, and expiries',
      icon: 'autorenew',
      status: t('serviceActive'),
      route: 'RenewServices',
    },
  ];

  const governmentServices = [
    {
      key: 'sassa',
      title: 'SASSA Status',
      subtitle: 'Grant eligibility and payment checks',
      icon: 'file-document-outline',
      provider: 'Social Development',
      status: t('serviceActive'),
      description: 'Track benefit payments, update banking info, and request status letters.',
      requirements: ['National ID', 'Bank details'],
    },
    {
      key: 'home-affairs',
      title: 'Home Affairs',
      subtitle: 'Identity, passport, and birth records',
      icon: 'account-group',
      provider: 'Home Affairs',
      status: t('serviceActive'),
      description: 'Manage identity services, passport updates, and civil registrations.',
      requirements: ['National ID', 'Proof of address'],
    },
    {
      key: 'tax',
      title: 'Tax Clearance',
      subtitle: 'Compliance certificates for work and tenders',
      icon: 'file-certificate-outline',
      provider: 'Revenue Service',
      status: t('serviceConnected'),
      description: 'Generate tax compliance status and submit supporting documents.',
      requirements: ['Tax number', 'National ID'],
    },
    {
      key: 'housing',
      title: 'Housing Register',
      subtitle: 'Track subsidy and housing allocation',
      icon: 'home-city-outline',
      provider: 'Human Settlements',
      status: t('servicePending'),
      description: 'Confirm registration status and update household details.',
      requirements: ['National ID', 'Household details'],
    },
    {
      key: 'education',
      title: 'Education Records',
      subtitle: 'Exam results and enrollment history',
      icon: 'school-outline',
      provider: 'Education Dept.',
      status: t('serviceConnected'),
      description: 'Access academic results and verification letters.',
      requirements: ['Student number', 'National ID'],
    },
    {
      key: 'transport',
      title: 'Vehicle Licensing',
      subtitle: 'Renew license disc and registration',
      icon: 'car-outline',
      provider: 'Road Traffic Dept.',
      status: t('serviceActive'),
      description: 'Manage vehicle license renewals and registration status.',
      requirements: ['License number', 'Proof of address'],
      route: 'TravelRenewal',
      params: { type: 'license', expiresOn: '2026-11-01' },
    },
  ];

  const handleOpenService = (service) => {
    if (service.route) {
      navigation.navigate(service.route, service.params || {});
      return;
    }
    navigation.navigate('ServiceDetails', {
      title: service.title,
      subtitle: service.subtitle,
      provider: service.provider,
      status: service.status,
      description: service.description,
      requirements: service.requirements,
    });
  };

  const summary = useMemo(
    () => ({
      connected: primaryServices.length,
      government: governmentServices.length,
    }),
    [governmentServices.length, primaryServices.length]
  );

  return (
    <View style={styles.container}>
      <ScreenBackdrop />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>{t('serviceCatalogTitle')}</Text>
        <Text style={styles.subtitle}>{t('serviceCatalogSubtitle')}</Text>

        <View style={styles.summaryCard}>
          <View>
            <Text style={styles.summaryLabel}>{t('primaryServicesTitle')}</Text>
            <Text style={styles.summaryValue}>{summary.connected}</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View>
            <Text style={styles.summaryLabel}>{t('governmentServices')}</Text>
            <Text style={styles.summaryValue}>{summary.government}</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View>
            <Text style={styles.summaryLabel}>{t('serviceStatus')}</Text>
            <Text style={styles.summaryValue}>{t('serviceActive')}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>{t('primaryServicesTitle')}</Text>
        {primaryServices.map(service => (
          <TouchableOpacity key={service.key} style={styles.serviceCard} onPress={() => handleOpenService(service)}>
            <View style={styles.serviceIcon}>
              <Icon name={service.icon} size={20} color={theme.colors.accent} />
            </View>
            <View style={styles.serviceBody}>
              <Text style={styles.serviceTitle}>{service.title}</Text>
              <Text style={styles.serviceSubtitle}>{service.subtitle}</Text>
            </View>
            <View style={styles.statusPill}>
              <Text style={styles.statusText}>{service.status}</Text>
            </View>
          </TouchableOpacity>
        ))}

        <Text style={styles.sectionTitle}>{t('governmentServices')}</Text>
        {governmentServices.map(service => (
          <TouchableOpacity key={service.key} style={styles.serviceCard} onPress={() => handleOpenService(service)}>
            <View style={styles.serviceIcon}>
              <Icon name={service.icon} size={20} color={theme.colors.accent} />
            </View>
            <View style={styles.serviceBody}>
              <Text style={styles.serviceTitle}>{service.title}</Text>
              <Text style={styles.serviceSubtitle}>{service.subtitle}</Text>
            </View>
            <View style={styles.statusPill}>
              <Text style={styles.statusText}>{service.status}</Text>
            </View>
          </TouchableOpacity>
        ))}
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
  sectionTitle: {
    marginTop: theme.spacing.large,
    marginBottom: theme.spacing.small,
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
    fontSize: theme.fontSizes.large,
  },
  serviceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.medium,
    padding: theme.spacing.medium,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: theme.spacing.small,
  },
  serviceIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.white,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  serviceBody: {
    flex: 1,
    marginLeft: theme.spacing.medium,
  },
  serviceTitle: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
  },
  serviceSubtitle: {
    marginTop: 4,
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
  },
  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(255,215,0,0.2)',
  },
  statusText: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.accent,
    fontSize: theme.fontSizes.small,
  },
});

export default ServicesCatalogScreen;
