import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import Icon from '../components/Icon';
import { useLanguage } from '../context/LanguageContext';
import theme from '../theme';

const SelectiveDisclosureScreen = ({ route, navigation }) => {
  const { t } = useLanguage();
  const request = route?.params?.request || 'Proof of Age (18+)';
  const [disclosure, setDisclosure] = useState({
    fullName: false,
    idNumber: false,
    address: false,
  });
  const [sessionActive, setSessionActive] = useState(false);
  const [lastVerified, setLastVerified] = useState(null);

  const issuedAt = useRef(new Date().toISOString()).current;
  const validityMinutes = 20;
  const pulse = useRef(new Animated.Value(0)).current;
  const spin = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const pulseLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 1600, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0, duration: 1600, useNativeDriver: true }),
      ])
    );
    const spinLoop = Animated.loop(
      Animated.timing(spin, { toValue: 1, duration: 7200, useNativeDriver: true })
    );

    pulseLoop.start();
    spinLoop.start();

    return () => {
      pulseLoop.stop();
      spinLoop.stop();
    };
  }, [pulse, spin]);

  const disclosureOptions = [
    {
      key: 'ageProof',
      label: 'Proof of age (18+)',
      description: 'Required. Shares only a yes or no result.',
      required: true,
    },
    {
      key: 'fullName',
      label: 'Full name',
      description: 'Optional. Helps match your record faster.',
    },
    {
      key: 'idNumber',
      label: 'ID number',
      description: 'Keep hidden unless required for a service.',
    },
    {
      key: 'address',
      label: 'Residential area',
      description: 'Shares city only, never your street address.',
    },
  ];

  const previewRows = [
    { label: 'Age 18+', value: 'Verified', highlight: true },
    { label: 'Full name', value: disclosure.fullName ? 'Naledi Khumalo' : 'Hidden' },
    { label: 'ID number', value: disclosure.idNumber ? '9012314567089' : 'Hidden ****7089' },
    { label: 'Area', value: disclosure.address ? 'Soweto, Johannesburg' : 'Hidden' },
  ];

  const qrPayload = useMemo(() => {
    const disclosed = {};
    if (disclosure.fullName) {
      disclosed.fullName = 'Naledi Khumalo';
    }
    if (disclosure.idNumber) {
      disclosed.idNumber = '9012314567089';
    } else {
      disclosed.idNumberMasked = '******7089';
    }
    if (disclosure.address) {
      disclosed.area = 'Soweto, Johannesburg';
    }

    return JSON.stringify({
      type: 'selective_disclosure',
      request,
      proof: { age18Plus: true },
      disclosed,
      issuedAt,
      validForMinutes: validityMinutes,
      signature: 'device_attested',
    });
  }, [disclosure, issuedAt, request, validityMinutes]);

  const payloadKb = useMemo(() => (qrPayload.length / 1024).toFixed(1), [qrPayload]);
  const pulseScale = pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.14] });
  const pulseOpacity = pulse.interpolate({ inputRange: [0, 1], outputRange: [0.22, 0] });
  const spinValue = spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
  const ringColor = sessionActive ? theme.colors.secondary : theme.colors.primary;

  const formatTime = (date) => {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  const toggleDisclosure = (key) => {
    setDisclosure(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleConfirmShare = () => {
    setSessionActive(true);
    setLastVerified(new Date());
  };

  return (
    <View style={styles.container}>
      <View pointerEvents="none" style={styles.patternLayer}>
        <View style={styles.patternCircle} />
        <View style={styles.patternDiamond} />
        <View style={styles.patternDot} />
      </View>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
              <Icon name="chevron-left" size={24} color={theme.colors.text} />
            </TouchableOpacity>
            <Text style={styles.brand}>{t('appName')}</Text>
            <View style={styles.headerSpacer} />
          </View>
          <Text style={styles.title}>{t('selectiveDisclosure')}</Text>
          <Text style={styles.subtitle}>{t('shareOnlyRequired')} Your data stays encrypted on your device.</Text>
          <View style={styles.trustRow}>
            <Icon name="shield-check" size={16} color={theme.colors.secondary} />
            <Text style={styles.trustText}>Offline-first, low-bandwidth proof</Text>
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardLabel}>{t('serviceRequest')}</Text>
            <View style={styles.pill}>
              <Text style={styles.pillText}>{t('required')}</Text>
            </View>
          </View>
          <Text style={styles.requestText}>{request}</Text>
          <Text style={styles.requestSubtext}>We confirm eligibility without exposing your full ID.</Text>
          <View pointerEvents="none" style={styles.cardGloss} />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>{t('chooseWhatShare')}</Text>
          <Text style={styles.cardSubtitle}>{t('changeBeforeScan')}</Text>
          {disclosureOptions.map(option => {
            const isRequired = option.required;
            const isActive = isRequired || disclosure[option.key];
            return (
              <Pressable
                key={option.key}
                disabled={isRequired}
                onPress={() => toggleDisclosure(option.key)}
                style={({ pressed }) => [
                  styles.optionRow,
                  pressed && !isRequired && styles.optionRowPressed,
                ]}
              >
                <View style={[styles.toggle, isActive && styles.toggleActive, isRequired && styles.toggleRequired]}>
                  {isActive && <Icon name="check" size={14} color={theme.colors.accent} />}
                </View>
                <View style={styles.optionText}>
                  <View style={styles.optionTitleRow}>
                    <Text style={styles.optionTitle}>{option.label}</Text>
                    {isRequired && <Text style={styles.requiredTag}>Required</Text>}
                  </View>
                  <Text style={styles.optionDescription}>{option.description}</Text>
                </View>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>{t('sharePreview')}</Text>
          <Text style={styles.cardSubtitle}>This is exactly what the verifier sees.</Text>
          {previewRows.map(row => (
            <View key={row.label} style={styles.previewRow}>
              <Text style={styles.previewLabel}>{row.label}</Text>
              {row.highlight ? (
                <View style={styles.previewBadge}>
                  <Text style={styles.previewBadgeText}>{row.value}</Text>
                </View>
              ) : (
                <Text style={styles.previewValue}>{row.value}</Text>
              )}
            </View>
          ))}
        </View>

        <View style={styles.qrCard}>
          <Text style={styles.cardTitle}>{t('offlineQr')}</Text>
          <Text style={styles.cardSubtitle}>Keep this screen open while they scan.</Text>
          {sessionActive && (
            <View style={styles.sessionBadge}>
              <Icon name="check-circle" size={16} color={theme.colors.secondary} />
              <Text style={styles.sessionBadgeText}>{t('sessionActive')}</Text>
            </View>
          )}
          <View style={styles.qrWrap}>
            <Animated.View
              style={[
                styles.qrPulse,
                { backgroundColor: ringColor, opacity: pulseOpacity, transform: [{ scale: pulseScale }] },
              ]}
            />
            <Animated.View style={[styles.qrRing, { borderColor: ringColor, transform: [{ rotate: spinValue }] }]} />
            <View style={styles.qrInner}>
              <QRCode value={qrPayload} size={190} color={theme.colors.accent} backgroundColor={theme.colors.white} />
            </View>
          </View>
          <View style={styles.qrMeta}>
            <View style={styles.qrMetaItem}>
              <Icon name="wifi-off" size={16} color={theme.colors.muted} />
              <Text style={styles.qrMetaText}>No data needed</Text>
            </View>
            <View style={styles.qrMetaDivider} />
            <Text style={styles.qrMetaText}>{payloadKb} KB payload</Text>
          </View>
          <View style={styles.qrMeta}>
            <View style={styles.qrMetaItem}>
              <Icon name="timer-outline" size={16} color={theme.colors.muted} />
              <Text style={styles.qrMetaText}>{t('validForMinutes', { minutes: validityMinutes })}</Text>
            </View>
            <View style={styles.qrMetaDivider} />
            <View style={styles.qrMetaItem}>
              <Icon name="check-decagram" size={16} color={theme.colors.secondary} />
              <Text style={styles.qrMetaText}>
                {t('lastVerified')}: {lastVerified ? formatTime(lastVerified) : t('notVerified')}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.secondaryButton} onPress={() => navigation.goBack()}>
            <Text style={styles.secondaryButtonText}>{t('endSession')}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.primaryButton, sessionActive && styles.primaryButtonActive]}
            onPress={handleConfirmShare}
            disabled={sessionActive}
          >
            <Text style={styles.primaryButtonText}>
              {sessionActive ? t('sessionActive') : t('confirmShare')}
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footerNote}>Your ID number stays hidden unless you choose to reveal it.</Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  patternLayer: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  patternCircle: {
    position: 'absolute',
    top: -40,
    right: -20,
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 2,
    borderColor: 'rgba(26,86,50,0.18)',
  },
  patternDiamond: {
    position: 'absolute',
    bottom: 80,
    left: -30,
    width: 120,
    height: 120,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'rgba(255,215,0,0.18)',
    transform: [{ rotate: '45deg' }],
  },
  patternDot: {
    position: 'absolute',
    top: 160,
    left: 40,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: 'rgba(27,27,75,0.2)',
  },
  content: {
    padding: theme.spacing.large,
    paddingBottom: theme.spacing.large + 12,
    flexGrow: 1,
  },
  header: {
    marginBottom: theme.spacing.large,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  brand: {
    fontSize: 14,
    letterSpacing: 2,
    color: theme.colors.text,
    fontFamily: theme.fonts.heading,
  },
  headerSpacer: {
    width: 38,
  },
  title: {
    fontSize: 30,
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
    marginTop: theme.spacing.medium,
  },
  subtitle: {
    marginTop: theme.spacing.small,
    color: theme.colors.muted,
    fontFamily: theme.fonts.body,
  },
  trustRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: theme.spacing.medium,
  },
  trustText: {
    marginLeft: theme.spacing.small,
    color: theme.colors.text,
    fontFamily: theme.fonts.body,
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.medium,
    padding: theme.spacing.large,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: theme.spacing.large,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.small,
  },
  cardLabel: {
    fontSize: theme.fontSizes.small,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: theme.colors.muted,
    fontFamily: theme.fonts.body,
  },
  pill: {
    backgroundColor: theme.colors.secondary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  pillText: {
    color: theme.colors.white,
    fontSize: theme.fontSizes.small,
    fontFamily: theme.fonts.heading,
  },
  requestText: {
    fontSize: 22,
    color: theme.colors.text,
    fontFamily: theme.fonts.heading,
  },
  requestSubtext: {
    marginTop: theme.spacing.small,
    color: theme.colors.muted,
    fontFamily: theme.fonts.body,
  },
  cardGloss: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 14,
    backgroundColor: 'rgba(255,255,255,0.6)',
    borderTopLeftRadius: theme.radii.medium,
    borderTopRightRadius: theme.radii.medium,
  },
  cardTitle: {
    fontSize: theme.fontSizes.large,
    color: theme.colors.text,
    fontFamily: theme.fonts.heading,
  },
  cardSubtitle: {
    marginTop: 6,
    color: theme.colors.muted,
    fontFamily: theme.fonts.body,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: theme.spacing.small,
    padding: theme.spacing.medium,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.white,
  },
  optionRowPressed: {
    backgroundColor: 'rgba(255,215,0,0.12)',
    borderColor: 'rgba(255,215,0,0.35)',
  },
  toggle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.medium,
    backgroundColor: theme.colors.surface,
  },
  toggleActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  toggleRequired: {
    borderColor: theme.colors.secondary,
    backgroundColor: 'rgba(26,86,50,0.12)',
  },
  optionText: {
    flex: 1,
  },
  optionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionTitle: {
    fontSize: theme.fontSizes.medium,
    color: theme.colors.text,
    fontFamily: theme.fonts.heading,
  },
  requiredTag: {
    fontSize: theme.fontSizes.small,
    color: theme.colors.secondary,
    fontFamily: theme.fonts.heading,
  },
  optionDescription: {
    marginTop: 4,
    color: theme.colors.muted,
    fontFamily: theme.fonts.body,
  },
  previewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(227,212,187,0.6)',
  },
  previewLabel: {
    color: theme.colors.text,
    fontFamily: theme.fonts.body,
  },
  previewValue: {
    color: theme.colors.text,
    fontFamily: theme.fonts.heading,
  },
  previewBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 14,
    backgroundColor: theme.colors.secondary,
  },
  previewBadgeText: {
    color: theme.colors.white,
    fontSize: theme.fontSizes.small,
    fontFamily: theme.fonts.heading,
  },
  qrCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.medium,
    padding: theme.spacing.large,
    borderWidth: 1,
    borderColor: theme.colors.primary,
    marginBottom: theme.spacing.large,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  sessionBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: theme.spacing.small,
    backgroundColor: 'rgba(26,86,50,0.12)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  sessionBadgeText: {
    marginLeft: 6,
    color: theme.colors.secondary,
    fontFamily: theme.fonts.heading,
    fontSize: theme.fontSizes.small,
  },
  qrWrap: {
    marginTop: theme.spacing.large,
    alignItems: 'center',
    justifyContent: 'center',
    width: 230,
    height: 230,
  },
  qrPulse: {
    position: 'absolute',
    width: 210,
    height: 210,
    borderRadius: 105,
  },
  qrRing: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 2,
  },
  qrInner: {
    backgroundColor: theme.colors.white,
    padding: 10,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  qrMeta: {
    marginTop: theme.spacing.medium,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qrMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  qrMetaText: {
    marginLeft: 6,
    color: theme.colors.muted,
    fontFamily: theme.fonts.body,
    fontSize: theme.fontSizes.small,
  },
  qrMetaDivider: {
    width: 1,
    height: 12,
    backgroundColor: theme.colors.border,
    marginHorizontal: theme.spacing.small,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.medium,
  },
  secondaryButton: {
    flex: 1,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
    paddingVertical: 14,
    alignItems: 'center',
    marginRight: theme.spacing.small,
  },
  secondaryButtonText: {
    color: theme.colors.text,
    fontFamily: theme.fonts.heading,
  },
  primaryButton: {
    flex: 1,
    borderRadius: 26,
    backgroundColor: theme.colors.accent,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryButtonActive: {
    opacity: 0.85,
  },
  primaryButtonText: {
    color: theme.colors.white,
    fontFamily: theme.fonts.heading,
  },
  footerNote: {
    textAlign: 'center',
    color: theme.colors.muted,
    fontFamily: theme.fonts.body,
    marginBottom: theme.spacing.large,
  },
});

export default SelectiveDisclosureScreen;
