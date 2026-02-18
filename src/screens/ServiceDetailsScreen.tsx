import React, { useMemo, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from '../components/Icon';
import ScreenBackdrop from '../components/ScreenBackdrop';
import { useLanguage } from '../context/LanguageContext';
import theme from '../theme';

const ServiceDetailsScreen = ({ route, navigation }) => {
  const { t } = useLanguage();
  const service = route?.params || {};
  const [submitted, setSubmitted] = useState(false);

  const requirements = service.requirements || ['National ID', 'Proof of address'];
  const statusTone = useMemo(() => {
    if (service.status === t('servicePending')) return theme.colors.primary;
    if (service.status === t('serviceActive')) return theme.colors.secondary;
    return theme.colors.border;
  }, [service.status, t]);

  const handleStart = () => {
    setSubmitted(true);
    Alert.alert(t('requestSubmittedTitle'), t('requestSubmittedBody'));
  };

  return (
    <View style={styles.container}>
      <ScreenBackdrop />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Icon name="chevron-left" size={24} color={theme.colors.text} />
          </TouchableOpacity>
          <View style={styles.headerText}>
            <Text style={styles.title}>{service.title || t('serviceCatalogTitle')}</Text>
            <Text style={styles.subtitle}>{service.subtitle || t('serviceCatalogSubtitle')}</Text>
          </View>
        </View>

        <View style={styles.statusCard}>
          <View>
            <Text style={styles.statusLabel}>{t('serviceStatus')}</Text>
            <Text style={styles.statusValue}>{service.status || t('serviceActive')}</Text>
          </View>
          <View style={[styles.statusPill, { borderColor: statusTone }]}>
            <Text style={styles.statusPillText}>{service.provider || 'Government service'}</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>{t('serviceOverview')}</Text>
          <Text style={styles.cardBody}>
            {service.description || 'This service keeps your records in sync with trusted providers and government offices.'}
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>{t('serviceRequirements')}</Text>
          {requirements.map((item: string) => (
            <View key={item} style={styles.requirementRow}>
              <Icon name="check-circle-outline" size={18} color={theme.colors.secondary} />
              <Text style={styles.requirementText}>{item}</Text>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>{t('serviceProcessing')}</Text>
          <Text style={styles.cardBody}>Typical turnaround: 2-4 business days.</Text>
        </View>

        <TouchableOpacity
          style={[styles.primaryButton, submitted && styles.primaryButtonDisabled]}
          onPress={handleStart}
          disabled={submitted}
        >
          <Text style={styles.primaryButtonText}>{submitted ? t('requestSubmittedTitle') : t('startRequest')}</Text>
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
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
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
    marginRight: theme.spacing.small,
  },
  headerText: {
    flex: 1,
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statusLabel: {
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
  },
  statusValue: {
    marginTop: 4,
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
    fontSize: theme.fontSizes.medium,
  },
  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
  },
  statusPillText: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
    fontSize: theme.fontSizes.small,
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
  },
  cardBody: {
    marginTop: theme.spacing.small,
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
  },
  requirementRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: theme.spacing.small,
  },
  requirementText: {
    marginLeft: theme.spacing.small,
    fontFamily: theme.fonts.body,
    color: theme.colors.text,
  },
  primaryButton: {
    marginTop: theme.spacing.large,
    backgroundColor: theme.colors.accent,
    paddingVertical: 14,
    borderRadius: 24,
    alignItems: 'center',
  },
  primaryButtonDisabled: {
    opacity: 0.7,
  },
  primaryButtonText: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.white,
    fontSize: theme.fontSizes.medium,
  },
});

export default ServiceDetailsScreen;
