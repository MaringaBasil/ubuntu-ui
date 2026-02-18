import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from '../components/Icon';
import ScreenBackdrop from '../components/ScreenBackdrop';
import { useLanguage } from '../context/LanguageContext';
import theme from '../theme';

const HomeScreen = ({ navigation }) => {
  const { t } = useLanguage();
  const [isOffline, setIsOffline] = useState(true);
  const [lastSync, setLastSync] = useState('2 hours ago');

  const user = {
    name: 'Naledi Khumalo',
    idMasked: '****7089',
    dob: '31 Dec 1990',
  };

  const handleShowId = () =>
    navigation.navigate('SelectiveDisclosure', {
      request: t('showMyIdRequest'),
    });

  const handleOpenVault = () => navigation.navigate('DocumentVault');
  const handleOpenPack = () => navigation.navigate('VerificationPack');
  const handleRenewServices = () => navigation.navigate('RenewServices');
  const handleOpenHealth = () => navigation.navigate('HealthRecords');
  const handleOpenJobs = () => navigation.navigate('JobCredentials');
  const handleOpenCatalog = () => navigation.navigate('ServicesCatalog');

  const actions = [
    {
      key: 'show',
      title: t('showMyId'),
      icon: 'qrcode-scan',
      tone: 'primary',
      onPress: handleShowId,
    },
    {
      key: 'scan',
      title: t('scanToVerify'),
      icon: 'camera',
      tone: 'accent',
      onPress: handleOpenPack,
    },
    {
      key: 'renew',
      title: t('renewServices'),
      icon: 'earth',
      tone: 'secondary',
      onPress: handleRenewServices,
    },
  ];

  const primaryServices = [
    {
      key: 'health',
      title: t('healthRecordsTitle'),
      subtitle: t('healthRecordsSubtitle'),
      icon: 'heart-pulse',
      meta: t('recordsSynced'),
      metaColor: theme.colors.secondary,
      onPress: handleOpenHealth,
      tone: theme.colors.secondary,
    },
    {
      key: 'jobs',
      title: t('jobCredentialsTitle'),
      subtitle: t('jobCredentialsSubtitle'),
      icon: 'briefcase-outline',
      meta: t('serviceConnected'),
      metaColor: theme.colors.accent,
      onPress: handleOpenJobs,
      tone: theme.colors.accent,
    },
  ];

  const serviceTiles = [
    {
      key: 'sassa',
      title: 'SASSA Status',
      subtitle: 'Benefit check',
      icon: 'file-document-outline',
      color: theme.colors.primary,
      textColor: theme.colors.accent,
      provider: 'Social Development',
      status: t('serviceActive'),
      description: 'Track grant eligibility, payment status, and verification letters.',
      requirements: ['National ID', 'Bank details'],
    },
    {
      key: 'home-affairs',
      title: 'Home Affairs',
      subtitle: 'Identity services',
      icon: 'account-group',
      color: theme.colors.secondary,
      textColor: theme.colors.white,
      provider: 'Home Affairs',
      status: t('serviceActive'),
      description: 'Manage ID, passport, and civil registration services.',
      requirements: ['National ID', 'Proof of address'],
    },
    {
      key: 'tax',
      title: 'Tax Clearance',
      subtitle: 'Compliance check',
      icon: 'file-certificate-outline',
      color: theme.colors.accent,
      textColor: theme.colors.white,
      provider: 'Revenue Service',
      status: t('serviceConnected'),
      description: 'Generate tax compliance letters for work and tenders.',
      requirements: ['Tax number', 'National ID'],
    },
    {
      key: 'housing',
      title: 'Housing Register',
      subtitle: 'Subsidy tracking',
      icon: 'home-city-outline',
      color: theme.colors.primary,
      textColor: theme.colors.accent,
      provider: 'Human Settlements',
      status: t('servicePending'),
      description: 'Confirm housing registration and update household details.',
      requirements: ['National ID', 'Household details'],
    },
    {
      key: 'education',
      title: 'Education Records',
      subtitle: 'Exam results',
      icon: 'school-outline',
      color: theme.colors.secondary,
      textColor: theme.colors.white,
      provider: 'Education Dept.',
      status: t('serviceConnected'),
      description: 'Access academic results and verification letters.',
      requirements: ['Student number', 'National ID'],
    },
    {
      key: 'transport',
      title: 'Vehicle Licensing',
      subtitle: 'Renew license disc',
      icon: 'car-outline',
      color: theme.colors.accent,
      textColor: theme.colors.white,
      provider: 'Road Traffic Dept.',
      status: t('serviceActive'),
      description: 'Manage vehicle license renewals and registration status.',
      requirements: ['License number', 'Proof of address'],
    },
  ];

  const activity = [
    {
      id: '1',
      title: 'Age proof shared',
      meta: 'Mzansi Bank - 10:12',
      icon: 'shield-check',
      color: theme.colors.secondary,
    },
    {
      id: '2',
      title: 'Address verified',
      meta: 'Department of Transport - Yesterday',
      icon: 'map-marker-check',
      color: theme.colors.primary,
    },
  ];

  const handleToggleConnection = () => {
    const nextOffline = !isOffline;
    setIsOffline(nextOffline);
    if (!nextOffline) {
      setLastSync('Just now');
      Alert.alert('Sync Started', 'Your wallet is syncing securely.');
    }
  };

  const handleQuickService = (service) => {
    navigation.navigate('ServiceDetails', {
      title: service.title,
      subtitle: service.subtitle,
      provider: service.provider,
      status: service.status,
      description: service.description,
      requirements: service.requirements,
    });
  };

  const handleViewHistory = () => {
    navigation.navigate('TransactionHistory');
  };

  const getActionStyles = (tone) => {
    if (tone === 'accent') {
      return { backgroundColor: theme.colors.accent, borderColor: theme.colors.accent, textColor: theme.colors.white };
    }
    if (tone === 'secondary') {
      return { backgroundColor: theme.colors.secondary, borderColor: theme.colors.secondary, textColor: theme.colors.white };
    }
    return { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary, textColor: theme.colors.accent };
  };

  return (
    <View style={styles.container}>
      <ScreenBackdrop />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <TouchableOpacity style={[styles.statusBar, isOffline ? styles.statusOffline : styles.statusOnline]} onPress={handleToggleConnection}>
        <View style={styles.statusRow}>
          <Icon name={isOffline ? 'wifi-off' : 'cloud-check'} size={20} color={theme.colors.white} />
          <View style={styles.statusTextGroup}>
            <Text style={styles.statusBarText}>{isOffline ? t('offlineVaultActive') : t('secureSyncActive')}</Text>
            <Text style={styles.statusSubtext}>{t('lastSync', { time: lastSync })}</Text>
          </View>
        </View>
        <Text style={styles.statusActionText}>{isOffline ? t('tapToSync') : t('tapToOffline')}</Text>
      </TouchableOpacity>

      <View style={styles.greetingRow}>
        <View>
          <Text style={styles.greetingLabel}>{t('welcomeBack')}</Text>
          <Text style={styles.greetingName}>{user.name}</Text>
        </View>
        <View style={styles.verifiedPill}>
          <Icon name="check-decagram" size={14} color={theme.colors.secondary} />
          <Text style={styles.verifiedText}>{t('verified')}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.smartCard} onPress={handleShowId}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardLabel}>{t('smartCardLabel')}</Text>
          <View style={styles.cardBadge}>
            <Icon name="shield-check" size={14} color={theme.colors.secondary} />
            <Text style={styles.cardBadgeText}>{t('deviceEncrypted')}</Text>
          </View>
        </View>
        <View style={styles.cardBody}>
          <Icon name="account-circle" size={84} color={theme.colors.accent} />
          <View style={styles.cardDetails}>
            <Text style={styles.cardName}>{user.name}</Text>
            <Text style={styles.cardMeta}>ID {user.idMasked}</Text>
            <Text style={styles.cardMeta}>DOB {user.dob}</Text>
          </View>
        </View>
        <View style={styles.cardFooter}>
          <View style={styles.cardFooterLeft}>
            <Icon name="qrcode" size={18} color={theme.colors.accent} />
            <Text style={styles.cardFooterText}>{t('tapToShowQr')}</Text>
          </View>
          <Text style={styles.cardExpiry}>{t('validTo', { year: '2029' })}</Text>
        </View>
      </TouchableOpacity>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('primaryActions')}</Text>
        <View style={styles.actionRow}>
          {actions.map((action, index) => {
            const { backgroundColor, borderColor, textColor } = getActionStyles(action.tone);
            return (
              <TouchableOpacity
                key={action.key}
                style={[styles.actionTile, index === actions.length - 1 && styles.actionTileLast, { backgroundColor, borderColor }]}
                onPress={action.onPress}
              >
                <Icon name={action.icon} size={26} color={textColor} />
                <Text style={[styles.actionText, { color: textColor }]}>{action.title}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{t('primaryServicesTitle')}</Text>
          <TouchableOpacity onPress={handleOpenCatalog}>
            <Text style={styles.sectionLink}>{t('seeAll')}</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.primaryGrid}>
          {primaryServices.map((service, index) => (
            <TouchableOpacity
              key={service.key}
              style={[styles.primaryCard, index === primaryServices.length - 1 && styles.primaryCardLast]}
              onPress={service.onPress}
            >
              <View style={[styles.primaryIcon, { backgroundColor: service.tone }]}>
                <Icon name={service.icon} size={22} color={theme.colors.white} />
              </View>
              <Text style={styles.primaryTitle}>{service.title}</Text>
              <Text style={styles.primarySubtitle}>{service.subtitle}</Text>
              <Text style={[styles.primaryMeta, { color: service.metaColor }]}>{service.meta}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{t('governmentServices')}</Text>
          <TouchableOpacity onPress={handleOpenCatalog}>
            <Text style={styles.sectionLink}>{t('viewAll')}</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.serviceRow}>
          {serviceTiles.map(tile => (
            <TouchableOpacity
              key={tile.key}
              style={[styles.serviceTile, { backgroundColor: tile.color }]}
              onPress={() => handleQuickService(tile)}
            >
              <Icon name={tile.icon} size={28} color={tile.textColor} />
              <Text style={[styles.serviceTitle, { color: tile.textColor }]}>{tile.title}</Text>
              <Text style={[styles.serviceSubtitle, { color: tile.textColor }]}>{tile.subtitle}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{t('recentActivity')}</Text>
          <TouchableOpacity onPress={handleViewHistory}>
            <Text style={styles.sectionLink}>{t('viewAll')}</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.activityCard}>
          {activity.map((item, index) => {
            const iconColor = item.color === theme.colors.primary ? theme.colors.accent : theme.colors.white;
            return (
              <View key={item.id} style={[styles.activityRow, index === activity.length - 1 && styles.activityRowLast]}>
                <View style={[styles.activityIcon, { backgroundColor: item.color }]}>
                  <Icon name={item.icon} size={16} color={iconColor} />
                </View>
                <View style={styles.activityText}>
                  <Text style={styles.activityTitle}>{item.title}</Text>
                  <Text style={styles.activityMeta}>{item.meta}</Text>
                </View>
              </View>
            );
          })}
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{t('documentVault')}</Text>
          <TouchableOpacity onPress={handleOpenVault}>
            <Text style={styles.sectionLink}>{t('viewAll')}</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.vaultCard} onPress={handleOpenVault}>
          <View style={styles.vaultHeader}>
            <View>
              <Text style={styles.vaultTitle}>{t('documentVaultSubtitle')}</Text>
              <Text style={styles.vaultSubtitle}>{t('vaultEncryptedTitle')}</Text>
            </View>
            <Icon name="chevron-right" size={20} color={theme.colors.muted} />
          </View>
          <View style={styles.vaultRow}>
            <View style={styles.vaultItem}>
              <Icon name="card-account-details-outline" size={18} color={theme.colors.accent} />
              <Text style={styles.vaultItemText}>{t('idDocument')}</Text>
              <Text style={styles.vaultItemMeta}>2029-03-31</Text>
            </View>
            <View style={styles.vaultItem}>
              <Icon name="home-map-marker" size={18} color={theme.colors.accent} />
              <Text style={styles.vaultItemText}>{t('proofOfAddress')}</Text>
              <Text style={styles.vaultItemMeta}>2026-08-15</Text>
            </View>
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{t('offlineVerificationPack')}</Text>
          <TouchableOpacity onPress={handleOpenPack}>
            <Text style={styles.sectionLink}>{t('viewAll')}</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.packCard} onPress={handleOpenPack}>
          <View style={styles.packHeader}>
            <View style={styles.packIcon}>
              <Icon name="qrcode" size={20} color={theme.colors.accent} />
            </View>
            <View style={styles.packInfo}>
              <Text style={styles.packTitle}>{t('verificationPackSubtitle')}</Text>
              <Text style={styles.packSubtitle}>{t('cachedProofs')}: 3</Text>
            </View>
          </View>
          <View style={styles.packMetaRow}>
            <View style={styles.packMetaItem}>
              <Icon name="timer-outline" size={16} color={theme.colors.muted} />
              <Text style={styles.packMetaText}>{t('validUntil', { time: '14:40' })}</Text>
            </View>
            <View style={styles.packMetaItem}>
              <Icon name="check-decagram" size={16} color={theme.colors.secondary} />
              <Text style={styles.packMetaText}>{t('lastVerified')}: 2 hours ago</Text>
            </View>
          </View>
        </TouchableOpacity>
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
  scroll: {
    flex: 1,
  },
  content: {
    padding: theme.spacing.large,
    paddingBottom: theme.spacing.large + 12,
    flexGrow: 1,
  },
  statusBar: {
    borderRadius: theme.radii.medium,
    padding: theme.spacing.medium,
  },
  statusOffline: {
    backgroundColor: theme.colors.accent,
  },
  statusOnline: {
    backgroundColor: theme.colors.secondary,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusTextGroup: {
    marginLeft: theme.spacing.small,
  },
  statusBarText: {
    color: theme.colors.white,
    fontWeight: 'bold',
    fontFamily: theme.fonts.heading,
  },
  statusSubtext: {
    marginTop: 2,
    color: 'rgba(255,255,255,0.8)',
    fontFamily: theme.fonts.body,
    fontSize: theme.fontSizes.small,
  },
  statusActionText: {
    marginTop: theme.spacing.small,
    color: theme.colors.white,
    fontFamily: theme.fonts.body,
  },
  greetingRow: {
    marginTop: theme.spacing.large,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  greetingLabel: {
    color: theme.colors.muted,
    fontFamily: theme.fonts.body,
  },
  greetingName: {
    fontSize: 26,
    color: theme.colors.text,
    fontFamily: theme.fonts.heading,
  },
  verifiedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(26,86,50,0.12)',
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  verifiedText: {
    marginLeft: 6,
    color: theme.colors.secondary,
    fontFamily: theme.fonts.heading,
    fontSize: theme.fontSizes.small,
  },
  smartCard: {
    marginTop: theme.spacing.large,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.medium,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    padding: theme.spacing.large,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardLabel: {
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontSize: theme.fontSizes.small,
    color: theme.colors.muted,
    fontFamily: theme.fonts.body,
  },
  cardBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.white,
    borderRadius: 16,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  cardBadgeText: {
    marginLeft: 6,
    color: theme.colors.secondary,
    fontFamily: theme.fonts.heading,
    fontSize: theme.fontSizes.small,
  },
  cardBody: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: theme.spacing.medium,
  },
  cardDetails: {
    marginLeft: theme.spacing.medium,
  },
  cardName: {
    fontSize: theme.fontSizes.xlarge,
    color: theme.colors.text,
    fontFamily: theme.fonts.heading,
  },
  cardMeta: {
    marginTop: 4,
    color: theme.colors.muted,
    fontFamily: theme.fonts.body,
  },
  cardFooter: {
    marginTop: theme.spacing.large,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardFooterLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardFooterText: {
    marginLeft: 6,
    color: theme.colors.accent,
    fontFamily: theme.fonts.heading,
  },
  cardExpiry: {
    color: theme.colors.muted,
    fontFamily: theme.fonts.body,
    fontSize: theme.fontSizes.small,
  },
  section: {
    marginTop: theme.spacing.large,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.small,
  },
  sectionTitle: {
    fontSize: theme.fontSizes.large,
    color: theme.colors.text,
    fontFamily: theme.fonts.heading,
  },
  sectionLink: {
    color: theme.colors.accent,
    fontFamily: theme.fonts.heading,
    fontSize: theme.fontSizes.small,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  primaryGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  primaryCard: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.medium,
    padding: theme.spacing.medium,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginRight: theme.spacing.small,
  },
  primaryCardLast: {
    marginRight: 0,
  },
  primaryIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.small,
  },
  primaryTitle: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
    fontSize: theme.fontSizes.medium,
  },
  primarySubtitle: {
    marginTop: 4,
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
  },
  primaryMeta: {
    marginTop: theme.spacing.small,
    fontFamily: theme.fonts.heading,
    fontSize: theme.fontSizes.small,
  },
  actionTile: {
    flex: 1,
    borderRadius: 20,
    borderWidth: 1,
    paddingVertical: 18,
    alignItems: 'center',
    marginRight: theme.spacing.small,
  },
  actionTileLast: {
    marginRight: 0,
  },
  actionText: {
    marginTop: 8,
    fontFamily: theme.fonts.heading,
    fontSize: theme.fontSizes.small,
    textAlign: 'center',
  },
  serviceRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  serviceTile: {
    width: '32%',
    borderRadius: 18,
    padding: theme.spacing.small,
    minHeight: 120,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.small,
  },
  serviceTitle: {
    marginTop: theme.spacing.small,
    fontFamily: theme.fonts.heading,
    fontSize: theme.fontSizes.small,
    textAlign: 'center',
  },
  serviceSubtitle: {
    marginTop: 4,
    fontFamily: theme.fonts.body,
    fontSize: 11,
    textAlign: 'center',
  },
  activityCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.medium,
    padding: theme.spacing.medium,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  activityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.small,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  activityRowLast: {
    borderBottomWidth: 0,
  },
  activityIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activityText: {
    marginLeft: theme.spacing.medium,
  },
  activityTitle: {
    color: theme.colors.text,
    fontFamily: theme.fonts.heading,
  },
  activityMeta: {
    marginTop: 2,
    color: theme.colors.muted,
    fontFamily: theme.fonts.body,
    fontSize: theme.fontSizes.small,
  },
  vaultCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.medium,
    padding: theme.spacing.medium,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  vaultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  vaultTitle: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
    fontSize: theme.fontSizes.medium,
  },
  vaultSubtitle: {
    marginTop: 4,
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
  },
  vaultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: theme.spacing.medium,
  },
  vaultItem: {
    flex: 1,
    backgroundColor: theme.colors.white,
    borderRadius: 14,
    padding: theme.spacing.small,
    marginRight: theme.spacing.small,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  vaultItemText: {
    marginTop: 6,
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
    fontSize: theme.fontSizes.small,
  },
  vaultItemMeta: {
    marginTop: 4,
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    fontSize: 11,
  },
  packCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.medium,
    padding: theme.spacing.medium,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  packHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  packIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,215,0,0.2)',
  },
  packInfo: {
    marginLeft: theme.spacing.medium,
  },
  packTitle: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
  },
  packSubtitle: {
    marginTop: 4,
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
  },
  packMetaRow: {
    marginTop: theme.spacing.small,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  packMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  packMetaText: {
    marginLeft: 6,
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
  },
});

export default HomeScreen;
