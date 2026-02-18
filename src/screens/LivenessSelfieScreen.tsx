import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from '../components/Icon';
import ScreenBackdrop from '../components/ScreenBackdrop';
import { useLanguage } from '../context/LanguageContext';
import theme from '../theme';

const LivenessSelfieScreen = ({ navigation }) => {
  const { t } = useLanguage();
  const [running, setRunning] = useState(false);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    if (running) {
      timer = setTimeout(() => {
        setRunning(false);
        setComplete(true);
      }, 2200);
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [running]);

  const handleStart = () => {
    setComplete(false);
    setRunning(true);
  };

  return (
    <View style={styles.container}>
      <ScreenBackdrop />
      <View style={styles.content}>
        <Text style={styles.title}>{t('livenessTitle')}</Text>
        <Text style={styles.subtitle}>{t('livenessSubtitle')}</Text>

        <View style={styles.previewCard}>
          <View style={styles.selfieRing}>
            <Icon name="account" size={48} color={theme.colors.accent} />
          </View>
          <Text style={styles.previewText}>{running ? t('livenessInProgress') : t('captureSelfie')}</Text>
        </View>

        <View style={styles.promptCard}>
          <Text style={styles.sectionTitle}>{t('qualityChecks')}</Text>
          <View style={styles.promptRow}>
            <Icon name="eye-outline" size={20} color={theme.colors.muted} />
            <Text style={styles.promptText}>{t('blinkPrompt')}</Text>
          </View>
          <View style={styles.promptRow}>
            <Icon name="rotate-right" size={20} color={theme.colors.muted} />
            <Text style={styles.promptText}>{t('turnHeadPrompt')}</Text>
          </View>
          {complete && (
            <View style={styles.completeRow}>
              <Icon name="check-decagram" size={18} color={theme.colors.secondary} />
              <Text style={styles.completeText}>{t('livenessPassed')}</Text>
            </View>
          )}
        </View>

        <TouchableOpacity
          style={[styles.primaryButton, running && styles.primaryButtonDisabled]}
          onPress={handleStart}
          disabled={running}
        >
          <Text style={styles.primaryButtonText}>
            {running ? t('livenessInProgress') : t('startLiveness')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton} onPress={() => navigation.goBack()}>
          <Text style={styles.secondaryButtonText}>{complete ? t('livenessComplete') : t('endSession')}</Text>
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
  previewCard: {
    marginTop: theme.spacing.large,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.medium,
    padding: theme.spacing.large,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  selfieRing: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,215,0,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: theme.colors.primary,
  },
  previewText: {
    marginTop: theme.spacing.small,
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
  },
  promptCard: {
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
  },
  promptRow: {
    marginTop: theme.spacing.small,
    flexDirection: 'row',
    alignItems: 'center',
  },
  promptText: {
    marginLeft: theme.spacing.small,
    fontFamily: theme.fonts.body,
    color: theme.colors.text,
  },
  completeRow: {
    marginTop: theme.spacing.medium,
    flexDirection: 'row',
    alignItems: 'center',
  },
  completeText: {
    marginLeft: theme.spacing.small,
    fontFamily: theme.fonts.heading,
    color: theme.colors.secondary,
  },
  primaryButton: {
    marginTop: theme.spacing.large,
    borderRadius: 24,
    backgroundColor: theme.colors.accent,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryButtonDisabled: {
    opacity: 0.6,
  },
  primaryButtonText: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.white,
    fontSize: theme.fontSizes.medium,
  },
  secondaryButton: {
    marginTop: theme.spacing.small,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
  },
  secondaryButtonText: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
  },
});

export default LivenessSelfieScreen;
