import React, { useEffect, useMemo, useState } from 'react';
import { Alert, ScrollView, Share, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import Icon from '../components/Icon';
import ScreenBackdrop from '../components/ScreenBackdrop';
import { useLanguage } from '../context/LanguageContext';
import theme from '../theme';

const DocumentVaultScreen = ({ navigation, route }) => {
  const { t } = useLanguage();
  const [reminders, setReminders] = useState({
    id: true,
    address: true,
    passport: true,
    visa: true,
    license: true,
    birth: false,
  });
  const [documents, setDocuments] = useState([
    {
      id: 'id',
      icon: 'card-account-details-outline',
      accent: theme.colors.primary,
      lastScan: '2025-11-04',
      expiresOn: '2029-03-31',
      reminderDays: 30,
    },
    {
      id: 'address',
      icon: 'home-map-marker',
      accent: theme.colors.secondary,
      lastScan: '2026-01-12',
      expiresOn: '2026-08-15',
      reminderDays: 14,
    },
    {
      id: 'passport',
      icon: 'book-open-page-variant',
      accent: theme.colors.accent,
      lastScan: '2025-08-12',
      expiresOn: '2030-02-10',
      reminderDays: 60,
      numberLabelKey: 'passportNumberMasked',
      numberMasked: 'P****9821',
      nationality: 'ZAF',
      mrz: 'P<ZAFKHUMALO<<NALEDI<<<<<<<<<<<<<<<<<<<',
      canVerify: true,
      renewType: 'passport',
      verifyLabelKey: 'verifyPassport',
    },
    {
      id: 'visa',
      icon: 'airplane',
      accent: theme.colors.primary,
      lastScan: '2025-12-08',
      expiresOn: '2026-06-30',
      reminderDays: 21,
      numberLabelKey: 'visaNumber',
      numberMasked: 'V****4421',
      nationality: 'ZA',
      canVerify: true,
      renewType: 'visa',
      verifyLabelKey: 'verifyVisa',
    },
    {
      id: 'license',
      icon: 'card-account-details-outline',
      accent: theme.colors.secondary,
      lastScan: '2025-09-16',
      expiresOn: '2026-11-01',
      reminderDays: 30,
      numberLabelKey: 'licenseNumber',
      numberMasked: 'DL****3041',
      canVerify: true,
      renewType: 'license',
      replacementLabelKey: 'replaceLostCard',
      verifyLabelKey: 'verifyLicense',
    },
    {
      id: 'birth',
      icon: 'file-certificate-outline',
      accent: theme.colors.primary,
      lastScan: '2024-05-10',
      expiresOn: null,
      reminderDays: 0,
      numberLabelKey: 'birthRegNumber',
      numberMasked: 'BC-1990-1021',
      canVerify: true,
      renewType: 'birth',
      replacementLabelKey: 'reissueCopy',
      verifyLabelKey: 'verifyBirthCertificate',
    },
  ]);
  const [scanLog, setScanLog] = useState([
    { id: 'scan-1', docId: 'passport', date: '2025-08-12', expiresOn: '2030-02-10' },
    { id: 'scan-2', docId: 'visa', date: '2025-12-08', expiresOn: '2026-06-30' },
    { id: 'scan-3', docId: 'license', date: '2025-09-16', expiresOn: '2026-11-01' },
    { id: 'scan-4', docId: 'birth', date: '2024-05-10', expiresOn: null },
    { id: 'scan-5', docId: 'id', date: '2025-11-04', expiresOn: '2029-03-31' },
    { id: 'scan-6', docId: 'address', date: '2026-01-12', expiresOn: '2026-08-15' },
  ]);
  const digitalRecords = [
    {
      id: 'health',
      titleKey: 'healthRecordsTitle',
      subtitleKey: 'healthRecordsSubtitle',
      icon: 'heart-pulse',
      color: theme.colors.secondary,
      route: 'HealthRecords',
    },
    {
      id: 'jobs',
      titleKey: 'jobCredentialsTitle',
      subtitleKey: 'jobCredentialsSubtitle',
      icon: 'briefcase-outline',
      color: theme.colors.accent,
      route: 'JobCredentials',
    },
  ];

  const documentLabels = useMemo<Record<string, string>>(
    () => ({
      id: t('idDocument'),
      address: t('proofOfAddress'),
      passport: t('passport'),
      visa: t('visa'),
      license: t('license'),
      birth: t('birthCertificate'),
    }),
    [t]
  );

  const getDaysLeft = (dateValue?: string | null) => {
    if (!dateValue) return null;
    const today = new Date();
    const expiry = new Date(dateValue);
    if (Number.isNaN(expiry.getTime())) return null;
    const diffMs = expiry.getTime() - today.getTime();
    return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
  };

  const applyScan = (docId: string, date: string, mrz?: string) => {
    const selectedDoc = documents.find(item => item.id === docId);
    setDocuments(prev =>
      prev.map(doc =>
        doc.id === docId ? { ...doc, lastScan: date, mrz: mrz || doc.mrz } : doc
      )
    );
    const expiryValue = selectedDoc?.expiresOn ?? null;
    setScanLog(prev => [
      {
        id: `scan-${Date.now()}`,
        docId,
        date,
        expiresOn: expiryValue ? expiryValue : null,
      },
      ...prev,
    ].slice(0, 5));
    Alert.alert(t('scanAddedTitle'), t('scanAddedBody'));
  };

  useEffect(() => {
    const completedScan = route?.params?.completedScan;
    if (!completedScan) return;
    applyScan(completedScan.docId, completedScan.date, completedScan.mrz);
    navigation.setParams({ completedScan: null });
  }, [navigation, route?.params?.completedScan]);

  const handleAddScan = (docId: string) => {
    const doc = documents.find(item => item.id === docId);
    navigation.navigate('DocumentScanGuide', {
      docId,
      docLabel: documentLabels[docId],
      mode: doc?.mrz ? 'mrz' : 'standard',
    });
  };

  const handleVerifyDoc = (docId: string) => {
    navigation.navigate('VerificationPack', { focus: docId });
  };

  const handleRenewDoc = (doc, isExpired) => {
    if (!doc.renewType) return;
    navigation.navigate('TravelRenewal', {
      type: doc.renewType,
      expiresOn: doc.expiresOn,
      replacementRequested: !isExpired && Boolean(doc.replacementLabelKey),
    });
  };

  const handleExport = async () => {
    try {
      await Share.share({
        title: t('documentVault'),
        message: JSON.stringify({ documents, scans: scanLog, reminders }, null, 2),
      });
    } catch (error) {
      Alert.alert(t('export'), t('exportFailed'));
    }
  };

  const toggleReminder = (docId: string, value: boolean) => {
    setReminders(prev => ({ ...prev, [docId]: value }));
  };

  const handleOpenRecord = (routeName: string) => {
    navigation.navigate(routeName);
  };

  return (
    <View style={styles.container}>
      <ScreenBackdrop />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>{t('documentVault')}</Text>

        <View style={styles.heroCard}>
          <View style={styles.heroIconWrap}>
            <Icon name="shield-lock-outline" size={26} color={theme.colors.accent} />
          </View>
          <View style={styles.heroText}>
            <Text style={styles.heroTitle}>{t('vaultEncryptedTitle')}</Text>
            <Text style={styles.heroSubtitle}>{t('vaultEncryptedSubtitle')}</Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{t('digitalRecordsTitle')}</Text>
          <TouchableOpacity onPress={() => navigation.navigate('ServicesCatalog')}>
            <Text style={styles.sectionLink}>{t('seeAll')}</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.recordsRow}>
          {digitalRecords.map((record, index) => (
            <TouchableOpacity
              key={record.id}
              style={[styles.recordCard, index === digitalRecords.length - 1 && styles.recordCardLast]}
              onPress={() => handleOpenRecord(record.route)}
            >
              <View style={[styles.recordIcon, { backgroundColor: record.color }]}>
                <Icon name={record.icon} size={22} color={theme.colors.white} />
              </View>
              <Text style={styles.recordTitle}>{t(record.titleKey)}</Text>
              <Text style={styles.recordSubtitle}>{t(record.subtitleKey)}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{t('storedScans')}</Text>
          <TouchableOpacity onPress={handleExport}>
            <Text style={styles.sectionLink}>{t('export')}</Text>
          </TouchableOpacity>
        </View>

        {documents.map(doc => {
          const daysLeft = getDaysLeft(doc.expiresOn);
          const expiryLabel = doc.expiresOn ? t('expiresOn', { date: doc.expiresOn }) : t('noExpiry');
          const isExpired = daysLeft !== null && daysLeft === 0;
          const replacementLabel = doc.replacementLabelKey ? t(doc.replacementLabelKey) : null;
          const renewLabel = isExpired ? t('renewNow') : replacementLabel || t('renewOnline');
          const canRemind = daysLeft !== null;

          return (
          <View key={doc.id} style={styles.documentCard}>
            <View style={styles.documentHeader}>
              <View style={[styles.documentIcon, { backgroundColor: doc.accent }]}>
                <Icon name={doc.icon} size={22} color={theme.colors.white} />
              </View>
              <View style={styles.documentInfo}>
                <Text style={styles.documentTitle}>{documentLabels[doc.id]}</Text>
                <Text style={styles.documentMeta}>{t('lastScan', { time: doc.lastScan })}</Text>
                {doc.numberMasked && (
                  <Text style={styles.documentMeta}>
                    {t(doc.numberLabelKey || 'passportNumberMasked')}: {doc.numberMasked}
                    {doc.nationality ? ` | ${doc.nationality}` : ''}
                  </Text>
                )}
              </View>
              <View style={styles.documentActions}>
                <TouchableOpacity style={styles.scanButton} onPress={() => handleAddScan(doc.id)}>
                  <Icon name="camera" size={18} color={theme.colors.accent} />
                  <Text style={styles.scanButtonText}>{t('scanNow')}</Text>
                </TouchableOpacity>
                {doc.canVerify && (
                  <TouchableOpacity style={styles.verifyButton} onPress={() => handleVerifyDoc(doc.id)}>
                    <Icon name="shield-check" size={18} color={theme.colors.secondary} />
                    <Text style={styles.verifyButtonText}>
                      {doc.verifyLabelKey ? t(doc.verifyLabelKey) : t('verifyPassport')}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>

            {doc.mrz && (
              <View style={styles.mrzRow}>
                <Text style={styles.mrzLabel}>{t('mrzPreview')}</Text>
                <Text style={styles.mrzValue}>{doc.mrz.slice(0, 28)}...</Text>
              </View>
            )}

            <View style={styles.documentRow}>
              <View style={styles.badgeRow}>
                <Icon name="lock-check" size={16} color={theme.colors.secondary} />
                <Text style={styles.badgeText}>{t('encryptedOnDevice')}</Text>
              </View>
              <View style={styles.expiryGroup}>
                <Text style={styles.expiryText}>{expiryLabel}</Text>
                {daysLeft !== null && (
                  <Text style={[styles.expiryCountdown, isExpired && styles.expiryExpired]}>
                    {t('expiresIn', { days: daysLeft })}
                  </Text>
                )}
              </View>
            </View>

            <View style={styles.reminderRow}>
              <View>
                <Text style={styles.reminderTitle}>{t('expiryReminder')}</Text>
                <Text style={styles.reminderSubtitle}>
                  {canRemind ? t('remindBefore', { days: doc.reminderDays }) : t('noExpiry')}
                </Text>
              </View>
              <Switch
                value={reminders[doc.id as keyof typeof reminders]}
                onValueChange={(value) => toggleReminder(doc.id, value)}
                trackColor={{ false: theme.colors.muted, true: theme.colors.primary }}
                thumbColor={theme.colors.white}
                disabled={!canRemind}
              />
            </View>

            {doc.renewType && (
              <TouchableOpacity style={styles.renewButton} onPress={() => handleRenewDoc(doc, isExpired)}>
                <Icon name="autorenew" size={18} color={theme.colors.accent} />
                <Text style={styles.renewButtonText}>{renewLabel}</Text>
              </TouchableOpacity>
            )}
          </View>
        );
        })}

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{t('recentScans')}</Text>
        </View>
        <View style={styles.scanCard}>
          {scanLog.length === 0 ? (
            <Text style={styles.scanEmpty}>{t('scanHistoryEmpty')}</Text>
          ) : (
            scanLog.map((scan, index) => (
              <View key={scan.id} style={[styles.scanRow, index === scanLog.length - 1 && styles.scanRowLast]}>
                <View style={styles.scanIcon}>
                  <Icon name="camera" size={16} color={theme.colors.accent} />
                </View>
                <View style={styles.scanInfo}>
                  <Text style={styles.scanTitle}>{documentLabels[scan.docId]}</Text>
                  <Text style={styles.scanMeta}>{t('lastScan', { time: scan.date })}</Text>
                </View>
                <Text style={styles.scanExpiry}>
                  {scan.expiresOn ? t('expiresOn', { date: scan.expiresOn }) : t('noExpiry')}
                </Text>
              </View>
            ))
          )}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{t('travelTimeline')}</Text>
        </View>
        <TouchableOpacity style={styles.travelCard} onPress={() => navigation.navigate('TravelTimeline')}>
          <View style={styles.travelRow}>
            <View>
              <Text style={styles.travelTitle}>{t('travelTimelineSubtitle')}</Text>
              <Text style={styles.travelSubtitle}>{t('travelOfflineNote')}</Text>
            </View>
            <Icon name="chevron-right" size={20} color={theme.colors.muted} />
          </View>
        </TouchableOpacity>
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
  heroCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.medium,
    padding: theme.spacing.medium,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  heroIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255,215,0,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroText: {
    marginLeft: theme.spacing.medium,
    flex: 1,
  },
  heroTitle: {
    fontSize: theme.fontSizes.medium,
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
  },
  heroSubtitle: {
    marginTop: 4,
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: theme.spacing.large,
    marginBottom: theme.spacing.small,
  },
  sectionTitle: {
    fontSize: theme.fontSizes.large,
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
  },
  recordsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.small,
  },
  recordCard: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.medium,
    padding: theme.spacing.medium,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginRight: theme.spacing.small,
  },
  recordCardLast: {
    marginRight: 0,
  },
  recordIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.small,
  },
  recordTitle: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
    fontSize: theme.fontSizes.medium,
  },
  recordSubtitle: {
    marginTop: 4,
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
  },
  sectionLink: {
    color: theme.colors.accent,
    fontFamily: theme.fonts.heading,
    fontSize: theme.fontSizes.small,
  },
  documentCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.medium,
    padding: theme.spacing.medium,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: theme.spacing.medium,
  },
  documentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  documentIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  documentInfo: {
    flex: 1,
    marginLeft: theme.spacing.medium,
  },
  documentActions: {
    alignItems: 'flex-end',
  },
  documentTitle: {
    fontSize: theme.fontSizes.medium,
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
  },
  documentMeta: {
    marginTop: 4,
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
  },
  scanButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: theme.colors.white,
  },
  scanButtonText: {
    marginLeft: 6,
    fontFamily: theme.fonts.heading,
    color: theme.colors.accent,
    fontSize: theme.fontSizes.small,
  },
  verifyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(26,86,50,0.3)',
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: 'rgba(26,86,50,0.08)',
    marginTop: theme.spacing.small,
  },
  verifyButtonText: {
    marginLeft: 6,
    fontFamily: theme.fonts.heading,
    color: theme.colors.secondary,
    fontSize: theme.fontSizes.small,
  },
  mrzRow: {
    marginTop: theme.spacing.small,
    padding: theme.spacing.small,
    backgroundColor: theme.colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  mrzLabel: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  mrzValue: {
    marginTop: 4,
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
    fontSize: 11,
  },
  documentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: theme.spacing.small,
  },
  expiryGroup: {
    alignItems: 'flex-end',
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badgeText: {
    marginLeft: 6,
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
  },
  expiryText: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
    fontSize: theme.fontSizes.small,
  },
  expiryCountdown: {
    marginTop: 2,
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
  },
  expiryExpired: {
    color: theme.colors.danger,
    fontFamily: theme.fonts.heading,
  },
  renewButton: {
    marginTop: theme.spacing.small,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingVertical: 10,
    backgroundColor: theme.colors.white,
  },
  renewButtonText: {
    marginLeft: 6,
    fontFamily: theme.fonts.heading,
    color: theme.colors.accent,
  },
  reminderRow: {
    marginTop: theme.spacing.small,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  reminderTitle: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
    fontSize: theme.fontSizes.small,
  },
  reminderSubtitle: {
    marginTop: 4,
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
  },
  scanCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.medium,
    padding: theme.spacing.medium,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: theme.spacing.large,
  },
  scanEmpty: {
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
    textAlign: 'center',
  },
  scanRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.small,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  scanRowLast: {
    borderBottomWidth: 0,
  },
  scanIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.white,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  scanInfo: {
    flex: 1,
    marginLeft: theme.spacing.medium,
  },
  scanTitle: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
  },
  scanMeta: {
    marginTop: 4,
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
  },
  scanExpiry: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
    fontSize: theme.fontSizes.small,
  },
  travelCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.medium,
    padding: theme.spacing.medium,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: theme.spacing.large,
  },
  travelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  travelTitle: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
    fontSize: theme.fontSizes.medium,
  },
  travelSubtitle: {
    marginTop: 4,
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
  },
});

export default DocumentVaultScreen;
