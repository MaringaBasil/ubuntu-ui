import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from '../components/Icon';
import ScreenBackdrop from '../components/ScreenBackdrop';
import { useLanguage } from '../context/LanguageContext';
import theme from '../theme';

const DocumentScanGuideScreen = ({ navigation, route }) => {
  const { t } = useLanguage();
  const { docId, docLabel, mode } = route?.params || {};
  const [checks, setChecks] = useState({
    edges: false,
    glare: false,
    steady: false,
  });
  const [ready, setReady] = useState(false);

  const scanLabel = docLabel || t('documentVault');
  const targetDocId = docId || 'id';
  const isMrz = mode === 'mrz';
  const scanHint = targetDocId === 'visa' ? t('scanVisaPage') : isMrz ? t('scanPassportMrz') : t('scanNow');

  const checklist = useMemo(
    () => [
      { key: 'edges', label: t('edgeDetection') },
      { key: 'glare', label: t('glareCheck') },
      { key: 'steady', label: t('holdStill') },
    ],
    [t]
  );

  const handleRunChecks = () => {
    setChecks({ edges: true, glare: true, steady: true });
    setReady(true);
  };

  const handleCapture = () => {
    const date = new Date().toISOString().split('T')[0];
    const mrz = isMrz ? 'P<ZAFKHUMALO<<NALEDI<<<<<<<<<<<<<<<<<<<' : undefined;
    navigation.navigate('DocumentVault', { completedScan: { docId: targetDocId, date, mrz } });
  };

  return (
    <View style={styles.container}>
      <ScreenBackdrop />
      <View style={styles.content}>
        <Text style={styles.title}>{t('scanQualityTitle')}</Text>
        <Text style={styles.subtitle}>{t('scanQualitySubtitle')}</Text>

        <View style={styles.scanCard}>
          <View style={styles.scanHeader}>
            <View>
              <Text style={styles.scanLabel}>{scanLabel}</Text>
              <Text style={styles.scanHint}>{scanHint}</Text>
            </View>
            <View style={styles.scanIcon}>
              <Icon name={isMrz ? 'book-open-page-variant' : 'camera'} size={22} color={theme.colors.accent} />
            </View>
          </View>
          {isMrz && (
            <View style={styles.mrzHint}>
              <Text style={styles.mrzTitle}>{t('mrzCapture')}</Text>
              <Text style={styles.mrzText}>Align the MRZ lines within the frame.</Text>
            </View>
          )}
        </View>

        <View style={styles.checkCard}>
          <Text style={styles.sectionTitle}>{t('qualityChecks')}</Text>
          {checklist.map(item => {
            const passed = checks[item.key];
            return (
              <View key={item.key} style={styles.checkRow}>
                <View style={[styles.checkIcon, passed && styles.checkIconActive]}>
                  <Icon name={passed ? 'check' : 'minus'} size={16} color={passed ? theme.colors.white : theme.colors.muted} />
                </View>
                <Text style={styles.checkLabel}>{item.label}</Text>
                <Text style={styles.checkStatus}>{passed ? t('qualityReady') : t('qualityNeedsLight')}</Text>
              </View>
            );
          })}
          <TouchableOpacity style={styles.runButton} onPress={handleRunChecks}>
            <Icon name="flash" size={18} color={theme.colors.accent} />
            <Text style={styles.runButtonText}>{t('runChecks')}</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.captureButton, !ready && styles.captureButtonDisabled]}
          onPress={handleCapture}
          disabled={!ready}
        >
          <Text style={styles.captureText}>{t('captureScan')}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    flex: 1,
    padding: theme.spacing.large,
    justifyContent: 'space-between',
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
  scanCard: {
    marginTop: theme.spacing.large,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.medium,
    padding: theme.spacing.medium,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  scanHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  scanLabel: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
    fontSize: theme.fontSizes.medium,
  },
  scanHint: {
    marginTop: 4,
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
  },
  scanIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,215,0,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mrzHint: {
    marginTop: theme.spacing.small,
    padding: theme.spacing.small,
    borderRadius: 12,
    backgroundColor: theme.colors.white,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  mrzTitle: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
  },
  mrzText: {
    marginTop: 4,
    fontFamily: theme.fonts.body,
    color: theme.colors.text,
    fontSize: theme.fontSizes.small,
  },
  checkCard: {
    marginTop: theme.spacing.large,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.medium,
    padding: theme.spacing.medium,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  sectionTitle: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
    fontSize: theme.fontSizes.large,
    marginBottom: theme.spacing.small,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.small,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  checkIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.white,
  },
  checkIconActive: {
    backgroundColor: theme.colors.secondary,
    borderColor: theme.colors.secondary,
  },
  checkLabel: {
    flex: 1,
    marginLeft: theme.spacing.small,
    fontFamily: theme.fonts.body,
    color: theme.colors.text,
  },
  checkStatus: {
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
  },
  runButton: {
    marginTop: theme.spacing.medium,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.white,
    paddingVertical: 10,
  },
  runButtonText: {
    marginLeft: 6,
    fontFamily: theme.fonts.heading,
    color: theme.colors.accent,
  },
  captureButton: {
    marginTop: theme.spacing.large,
    borderRadius: 24,
    backgroundColor: theme.colors.accent,
    paddingVertical: 14,
    alignItems: 'center',
  },
  captureButtonDisabled: {
    opacity: 0.5,
  },
  captureText: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.white,
    fontSize: theme.fontSizes.medium,
  },
});

export default DocumentScanGuideScreen;
