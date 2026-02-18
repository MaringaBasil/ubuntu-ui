import React, { useEffect, useMemo, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Icon from '../components/Icon';
import ScreenBackdrop from '../components/ScreenBackdrop';
import { useLanguage } from '../context/LanguageContext';
import theme from '../theme';

const TravelRenewalScreen = ({ route }) => {
  const { t } = useLanguage();
  const type = route?.params?.type || 'passport';
  const expiresOn = route?.params?.expiresOn || null;
  const configs = {
    passport: {
      title: t('passportRenewal'),
      numberLabel: t('passportNumberMasked'),
      numberPlaceholder: 'P****9821',
      allowReplacement: false,
      docs: [t('docPhoto'), t('docProofOfResidence'), t('docOldPassport'), t('docPassport')],
    },
    visa: {
      title: t('visaRenewal'),
      numberLabel: t('visaNumber'),
      numberPlaceholder: 'V****4421',
      allowReplacement: false,
      docs: [t('docPhoto'), t('docProofOfResidence'), t('docVisaPage'), t('docVisa')],
    },
    license: {
      title: t('licenseRenewal'),
      numberLabel: t('licenseNumber'),
      numberPlaceholder: 'DL****3041',
      allowReplacement: true,
      replacementLabel: t('replaceLostCard'),
      replacementReasons: [t('lostCard'), t('damagedCard')],
      docs: [t('docLicense'), t('docProofOfResidence'), t('docIdCard')],
    },
    birth: {
      title: t('birthCertificateRenewal'),
      numberLabel: t('birthRegNumber'),
      numberPlaceholder: 'BC-1990-1021',
      allowReplacement: true,
      replacementLabel: t('reissueCopy'),
      replacementReasons: [t('lostCard'), t('nameChange')],
      docs: [t('docBirthCertificate'), t('docIdCard')],
    },
  };
  const config = configs[type] || configs.passport;
  const title = config.title;
  const [form, setForm] = useState({
    number: '',
    email: '',
    phone: '',
    nationality: '',
    travelDate: '',
  });
  const [statusIndex, setStatusIndex] = useState(-1);
  const [reference, setReference] = useState('');
  const [submittedAt, setSubmittedAt] = useState('');
  const [replacementRequested, setReplacementRequested] = useState(Boolean(route?.params?.replacementRequested));
  const [replacementReason, setReplacementReason] = useState(config.replacementReasons?.[0] || '');
  const numberLabel = config.numberLabel;
  const numberPlaceholder = config.numberPlaceholder;
  const showTravelDate = type === 'passport' || type === 'visa';

  const requiredDocs = useMemo(() => config.docs, [config.docs]);

  const expiryInfo = useMemo(() => {
    if (!expiresOn) {
      return { label: t('noExpiry'), isExpired: false };
    }
    const expiryDate = new Date(expiresOn);
    if (Number.isNaN(expiryDate.getTime())) {
      return { label: t('noExpiry'), isExpired: false };
    }
    const isExpired = expiryDate.getTime() < Date.now();
    return { label: t('expiresOn', { date: expiresOn }), isExpired };
  }, [expiresOn, t]);

  const canReplace = config.allowReplacement && !expiryInfo.isExpired;

  useEffect(() => {
    if (!canReplace) {
      setReplacementRequested(false);
    }
  }, [canReplace]);

  const steps = useMemo(
    () => [t('statusSubmitted'), t('statusInReview'), t('statusAppointment'), t('statusApproved')],
    [t]
  );

  const handleSubmit = () => {
    const ref = `UW-${Date.now().toString().slice(-6)}`;
    const date = new Date().toISOString().split('T')[0];
    setReference(ref);
    setSubmittedAt(date);
    setStatusIndex(0);
    Alert.alert(t('renewSuccessTitle'), t('onlineRenewalNote'));
  };

  const handleAppointment = () => {
    Alert.alert(t('appointmentBooking'), t('appointmentPlaceholder'));
  };

  const updateField = (key: string, value: string) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  return (
    <View style={styles.container}>
      <ScreenBackdrop />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{t('onlineRenewalNote')}</Text>

        <View style={styles.statusCard}>
          <Text style={styles.sectionTitle}>{t('applicationStatus')}</Text>
          {steps.map((step, index) => {
            const active = statusIndex >= index && statusIndex >= 0;
            return (
              <View key={step} style={styles.statusRow}>
                <View style={[styles.statusDot, active && styles.statusDotActive]} />
                <Text style={[styles.statusText, active && styles.statusTextActive]}>{step}</Text>
              </View>
            );
          })}
        </View>

        <View style={styles.expiryCard}>
          <Text style={styles.sectionTitle}>{t('expiryStatus')}</Text>
          <View style={styles.expiryRow}>
            <Icon
              name={expiryInfo.isExpired ? 'alert-circle-outline' : 'check-circle-outline'}
              size={18}
              color={expiryInfo.isExpired ? theme.colors.danger : theme.colors.secondary}
            />
            <Text style={styles.expiryValue}>{expiryInfo.label}</Text>
          </View>
          {expiryInfo.isExpired && <Text style={styles.expiryAlert}>{t('renewalRequired')}</Text>}
        </View>

        {config.allowReplacement && (
          <View style={styles.replacementCard}>
            <View style={styles.replacementHeader}>
              <Text style={styles.sectionTitle}>{t('replacementOptions')}</Text>
              <Switch
                value={replacementRequested}
                onValueChange={setReplacementRequested}
                trackColor={{ false: theme.colors.muted, true: theme.colors.primary }}
                thumbColor={theme.colors.white}
                disabled={!canReplace}
              />
            </View>
            <Text style={styles.subtitleText}>{config.replacementLabel}</Text>
            {!canReplace && <Text style={styles.expiryAlert}>{t('renewalRequired')}</Text>}
            {replacementRequested && canReplace && (
              <View style={styles.reasonRow}>
                <Text style={styles.reasonLabel}>{t('replacementReason')}</Text>
                <View style={styles.reasonChips}>
                  {config.replacementReasons?.map(reason => {
                    const isActive = reason === replacementReason;
                    return (
                      <TouchableOpacity
                        key={reason}
                        style={[styles.reasonChip, isActive && styles.reasonChipActive]}
                        onPress={() => setReplacementReason(reason)}
                      >
                        <Text style={[styles.reasonChipText, isActive && styles.reasonChipTextActive]}>{reason}</Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            )}
          </View>
        )}

        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>{t('startOnlineRenewal')}</Text>
          <Text style={styles.inputLabel}>{numberLabel}</Text>
          <TextInput
            style={styles.input}
            placeholder={numberPlaceholder}
            value={form.number}
            onChangeText={(value) => updateField('number', value)}
            placeholderTextColor={theme.colors.muted}
          />
          <Text style={styles.inputLabel}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="name@example.com"
            value={form.email}
            onChangeText={(value) => updateField('email', value)}
            placeholderTextColor={theme.colors.muted}
          />
          <Text style={styles.inputLabel}>Phone</Text>
          <TextInput
            style={styles.input}
            placeholder="+27 72 555 0142"
            value={form.phone}
            onChangeText={(value) => updateField('phone', value)}
            placeholderTextColor={theme.colors.muted}
          />
          <Text style={styles.inputLabel}>{t('nationality')}</Text>
          <TextInput
            style={styles.input}
            placeholder="ZAF"
            value={form.nationality}
            onChangeText={(value) => updateField('nationality', value)}
            placeholderTextColor={theme.colors.muted}
          />
          {showTravelDate && (
            <>
              <Text style={styles.inputLabel}>Travel date</Text>
              <TextInput
                style={styles.input}
                placeholder="2026-05-10"
                value={form.travelDate}
                onChangeText={(value) => updateField('travelDate', value)}
                placeholderTextColor={theme.colors.muted}
              />
            </>
          )}
        </View>

        <View style={styles.docsCard}>
          <Text style={styles.sectionTitle}>{t('requiredDocuments')}</Text>
          {requiredDocs.map(doc => (
            <View key={doc} style={styles.docRow}>
              <Icon name="check-circle-outline" size={18} color={theme.colors.secondary} />
              <Text style={styles.docText}>{doc}</Text>
            </View>
          ))}
        </View>

        <View style={styles.appointmentCard}>
          <View>
            <Text style={styles.sectionTitle}>{t('appointmentBooking')}</Text>
            <Text style={styles.subtitleText}>{t('appointmentPlaceholder')}</Text>
          </View>
          <TouchableOpacity style={styles.appointmentButton} onPress={handleAppointment}>
            <Icon name="calendar" size={18} color={theme.colors.accent} />
            <Text style={styles.appointmentText}>Book</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitText}>{t('submitOnlineRenewal')}</Text>
        </TouchableOpacity>

        {reference && (
          <View style={styles.receiptCard}>
            <Text style={styles.sectionTitle}>{t('renewalReceipt')}</Text>
            <View style={styles.receiptRow}>
              <Text style={styles.receiptLabel}>{t('referenceNumber')}</Text>
              <Text style={styles.receiptValue}>{reference}</Text>
            </View>
            <View style={styles.receiptRow}>
              <Text style={styles.receiptLabel}>{t('statusSubmitted')}</Text>
              <Text style={styles.receiptValue}>{submittedAt}</Text>
            </View>
            {replacementRequested && canReplace && (
              <View style={styles.receiptRow}>
                <Text style={styles.receiptLabel}>{t('replacementOptions')}</Text>
                <Text style={styles.receiptValue}>{replacementReason}</Text>
              </View>
            )}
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
  },
  subtitle: {
    marginTop: 6,
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
  },
  statusCard: {
    marginTop: theme.spacing.large,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.medium,
    padding: theme.spacing.medium,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  expiryCard: {
    marginTop: theme.spacing.large,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.medium,
    padding: theme.spacing.medium,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  expiryRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  expiryValue: {
    marginLeft: theme.spacing.small,
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
  },
  expiryAlert: {
    marginTop: 6,
    fontFamily: theme.fonts.body,
    color: theme.colors.danger,
  },
  replacementCard: {
    marginTop: theme.spacing.large,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.medium,
    padding: theme.spacing.medium,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  replacementHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
    fontSize: theme.fontSizes.large,
    marginBottom: theme.spacing.small,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: theme.colors.border,
    marginRight: theme.spacing.small,
  },
  statusDotActive: {
    backgroundColor: theme.colors.secondary,
  },
  statusText: {
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
  },
  statusTextActive: {
    color: theme.colors.text,
    fontFamily: theme.fonts.heading,
  },
  formCard: {
    marginTop: theme.spacing.large,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.medium,
    padding: theme.spacing.medium,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  inputLabel: {
    marginTop: theme.spacing.small,
    fontFamily: theme.fonts.heading,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  input: {
    marginTop: 6,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 12,
    paddingHorizontal: theme.spacing.small,
    paddingVertical: 10,
    fontFamily: theme.fonts.body,
    color: theme.colors.text,
    backgroundColor: theme.colors.white,
  },
  docsCard: {
    marginTop: theme.spacing.large,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.medium,
    padding: theme.spacing.medium,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  docRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
  },
  docText: {
    marginLeft: theme.spacing.small,
    fontFamily: theme.fonts.body,
    color: theme.colors.text,
  },
  appointmentCard: {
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
  subtitleText: {
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
  },
  reasonRow: {
    marginTop: theme.spacing.small,
  },
  reasonLabel: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  reasonChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: theme.spacing.small,
  },
  reasonChip: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: theme.colors.white,
    marginRight: theme.spacing.small,
    marginBottom: theme.spacing.small,
  },
  reasonChipActive: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primary,
  },
  reasonChipText: {
    fontFamily: theme.fonts.body,
    color: theme.colors.text,
    fontSize: theme.fontSizes.small,
  },
  reasonChipTextActive: {
    color: theme.colors.accent,
    fontFamily: theme.fonts.heading,
  },
  appointmentButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: theme.colors.white,
  },
  appointmentText: {
    marginLeft: 6,
    fontFamily: theme.fonts.heading,
    color: theme.colors.accent,
  },
  submitButton: {
    marginTop: theme.spacing.large,
    backgroundColor: theme.colors.accent,
    paddingVertical: 14,
    borderRadius: 24,
    alignItems: 'center',
  },
  submitText: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.white,
    fontSize: theme.fontSizes.medium,
  },
  receiptCard: {
    marginTop: theme.spacing.large,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.medium,
    padding: theme.spacing.medium,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  receiptRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  receiptLabel: {
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
  },
  receiptValue: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
  },
});

export default TravelRenewalScreen;
