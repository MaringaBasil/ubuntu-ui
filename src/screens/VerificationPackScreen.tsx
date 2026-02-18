import React, { useEffect, useMemo, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from '../components/Icon';
import ScreenBackdrop from '../components/ScreenBackdrop';
import { useLanguage } from '../context/LanguageContext';
import theme from '../theme';

const formatTime = (date: Date) => {
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
};

const formatDateTime = (date: Date) => {
  const datePart = date.toISOString().split('T')[0];
  return `${datePart} ${formatTime(date)}`;
};

const VerificationPackScreen = ({ route }) => {
  const { t } = useLanguage();
  const focus = route?.params?.focus;
  const [now, setNow] = useState(new Date());
  const [packItems, setPackItems] = useState([
    {
      id: 'age-proof',
      titleKey: 'ageProof',
      issuer: 'Mzansi Bank',
      issuedAt: new Date(Date.now() - 1000 * 60 * 20),
      validMinutes: 45,
      lastVerified: new Date(Date.now() - 1000 * 60 * 90),
      accent: theme.colors.primary,
    },
    {
      id: 'address-proof',
      titleKey: 'proofOfAddress',
      issuer: 'Dept. of Transport',
      issuedAt: new Date(Date.now() - 1000 * 60 * 10),
      validMinutes: 30,
      lastVerified: new Date(Date.now() - 1000 * 60 * 220),
      accent: theme.colors.secondary,
    },
    {
      id: 'passport',
      titleKey: 'passportValidity',
      issuer: 'Home Affairs',
      issuedAt: new Date(Date.now() - 1000 * 60 * 6),
      validMinutes: 20,
      lastVerified: new Date(Date.now() - 1000 * 60 * 12),
      accent: theme.colors.accent,
    },
    {
      id: 'visa',
      titleKey: 'visaValidity',
      issuer: 'Immigration',
      issuedAt: new Date(Date.now() - 1000 * 60 * 12),
      validMinutes: 25,
      lastVerified: new Date(Date.now() - 1000 * 60 * 42),
      accent: theme.colors.primary,
    },
    {
      id: 'license',
      titleKey: 'licenseValidity',
      issuer: 'Road Traffic Dept.',
      issuedAt: new Date(Date.now() - 1000 * 60 * 8),
      validMinutes: 30,
      lastVerified: new Date(Date.now() - 1000 * 60 * 30),
      accent: theme.colors.secondary,
    },
    {
      id: 'birth',
      titleKey: 'birthCertificateValidity',
      issuer: 'Home Affairs',
      issuedAt: new Date(Date.now() - 1000 * 60 * 18),
      validMinutes: 40,
      lastVerified: new Date(Date.now() - 1000 * 60 * 55),
      accent: theme.colors.primary,
    },
  ]);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const cachedCount = packItems.length;

  const summary = useMemo(
    () => ({
      cached: cachedCount,
      lastRefresh: formatTime(packItems[0].issuedAt),
    }),
    [cachedCount, packItems]
  );

  const handleRefresh = () => {
    const refreshedAt = new Date();
    setPackItems(prev =>
      prev.map(item => ({
        ...item,
        issuedAt: refreshedAt,
        lastVerified: refreshedAt,
      }))
    );
    Alert.alert(t('refreshSuccess'), t('offlinePackNote'));
  };

  const renderValidity = (issuedAt: Date, validMinutes: number) => {
    const validUntil = new Date(issuedAt.getTime() + validMinutes * 60000);
    const minutesLeft = Math.max(0, Math.ceil((validUntil.getTime() - now.getTime()) / 60000));
    return {
      validUntil,
      minutesLeft,
      active: minutesLeft > 0,
    };
  };

  return (
    <View style={styles.container}>
      <ScreenBackdrop />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>{t('offlineVerificationPack')}</Text>

        <View style={styles.summaryCard}>
          <View>
            <Text style={styles.summaryTitle}>{t('cachedProofs')}</Text>
            <Text style={styles.summaryValue}>{summary.cached}</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View>
            <Text style={styles.summaryTitle}>{t('validityWindow')}</Text>
            <Text style={styles.summaryValue}>30-45 min</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View>
            <Text style={styles.summaryTitle}>Sync</Text>
            <Text style={styles.summaryValue}>{summary.lastRefresh}</Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{t('cachedProofs')}</Text>
          <TouchableOpacity style={styles.refreshButton} onPress={handleRefresh}>
            <Icon name="refresh" size={18} color={theme.colors.accent} />
            <Text style={styles.refreshText}>{t('refreshPack')}</Text>
          </TouchableOpacity>
        </View>

        {packItems.map(item => {
          const { validUntil, minutesLeft, active } = renderValidity(item.issuedAt, item.validMinutes);
          return (
            <View
              key={item.id}
              style={[styles.packCard, focus === item.id && styles.packCardFocused]}
            >
              <View style={styles.packHeader}>
                <View style={[styles.packIcon, { backgroundColor: item.accent }]}>
                  <Icon name="qrcode" size={20} color={theme.colors.white} />
                </View>
                <View style={styles.packInfo}>
                  <Text style={styles.packTitle}>{item.titleKey ? t(item.titleKey) : item.title}</Text>
                  <Text style={styles.packIssuer}>{item.issuer}</Text>
                </View>
                <View style={[styles.statusPill, active ? styles.statusActive : styles.statusExpired]}>
                  <Text style={styles.statusText}>{active ? t('packActive') : t('packExpired')}</Text>
                </View>
              </View>

              <View style={styles.packMetaRow}>
                <View style={styles.packMetaItem}>
                  <Icon name="timer-outline" size={16} color={theme.colors.muted} />
                  <Text style={styles.packMetaText}>{t('minutesLeft', { minutes: minutesLeft })}</Text>
                </View>
                <View style={styles.packMetaItem}>
                  <Icon name="clock-outline" size={16} color={theme.colors.muted} />
                  <Text style={styles.packMetaText}>{t('validUntil', { time: formatTime(validUntil) })}</Text>
                </View>
              </View>

              <View style={styles.packStampRow}>
                <Icon name="check-decagram" size={16} color={theme.colors.secondary} />
                <Text style={styles.packStampText}>
                  {t('lastVerified')}: {formatDateTime(item.lastVerified)}
                </Text>
              </View>
            </View>
          );
        })}

        <Text style={styles.footerNote}>{t('offlinePackNote')}</Text>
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
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.medium,
    padding: theme.spacing.medium,
    borderWidth: 1,
    borderColor: theme.colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  summaryTitle: {
    color: theme.colors.muted,
    fontFamily: theme.fonts.body,
    fontSize: theme.fontSizes.small,
  },
  summaryValue: {
    marginTop: 4,
    color: theme.colors.text,
    fontFamily: theme.fonts.heading,
    fontSize: theme.fontSizes.large,
  },
  summaryDivider: {
    width: 1,
    height: 40,
    backgroundColor: theme.colors.border,
  },
  sectionHeader: {
    marginTop: theme.spacing.large,
    marginBottom: theme.spacing.small,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
    fontSize: theme.fontSizes.large,
  },
  refreshButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.white,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  refreshText: {
    marginLeft: 6,
    fontFamily: theme.fonts.heading,
    color: theme.colors.accent,
    fontSize: theme.fontSizes.small,
  },
  packCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.medium,
    padding: theme.spacing.medium,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: theme.spacing.medium,
  },
  packCardFocused: {
    borderColor: theme.colors.secondary,
    backgroundColor: 'rgba(26,86,50,0.06)',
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
  },
  packInfo: {
    flex: 1,
    marginLeft: theme.spacing.medium,
  },
  packTitle: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
    fontSize: theme.fontSizes.medium,
  },
  packIssuer: {
    marginTop: 4,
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
    backgroundColor: 'rgba(26,86,50,0.16)',
  },
  statusExpired: {
    backgroundColor: 'rgba(178,59,50,0.14)',
  },
  statusText: {
    fontFamily: theme.fonts.heading,
    fontSize: theme.fontSizes.small,
    color: theme.colors.text,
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
  packStampRow: {
    marginTop: theme.spacing.small,
    flexDirection: 'row',
    alignItems: 'center',
  },
  packStampText: {
    marginLeft: 6,
    fontFamily: theme.fonts.body,
    color: theme.colors.text,
    fontSize: theme.fontSizes.small,
  },
  footerNote: {
    marginTop: theme.spacing.small,
    textAlign: 'center',
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
  },
});

export default VerificationPackScreen;
