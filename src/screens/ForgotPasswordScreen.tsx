import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Button from '../components/Button';
import Icon from '../components/Icon';
import ScreenBackdrop from '../components/ScreenBackdrop';
import { useLanguage } from '../context/LanguageContext';
import theme from '../theme';

const ForgotPasswordScreen = ({ navigation }) => {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSend = () => {
    if (!email) {
      setError('Email is required.');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setSent(true);
      Alert.alert(t('resetSentTitle'), t('resetSentBody'));
    }, 1200);
  };

  return (
    <View style={styles.container}>
      <ScreenBackdrop />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <View style={styles.heroIcon}>
            <Icon name="lock-reset" size={44} color={theme.colors.accent} />
          </View>
          <Text style={styles.title}>{t('forgotPasswordTitle')}</Text>
          <Text style={styles.subtitle}>{t('forgotPasswordSubtitle')}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Email address</Text>
          <View style={styles.inputRow}>
            <Icon name="email-outline" size={20} color={theme.colors.muted} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="name@example.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor={theme.colors.muted}
            />
          </View>
          {error ? <Text style={styles.error}>{error}</Text> : null}

          {sent && (
            <View style={styles.successCard}>
              <Icon name="check-decagram" size={18} color={theme.colors.secondary} />
              <Text style={styles.successText}>{t('resetSentBody')}</Text>
            </View>
          )}

          <Button
            title={sent ? 'Resend reset link' : t('sendResetLink')}
            onPress={handleSend}
            isLoading={isSending}
            disabled={isSending}
          />
          <TouchableOpacity style={styles.backLink} onPress={() => navigation.navigate('Login')}>
            <Text style={styles.backText}>{t('backToLogin')}</Text>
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
  content: {
    padding: theme.spacing.large,
    paddingBottom: theme.spacing.large + 12,
  },
  hero: {
    alignItems: 'center',
    marginTop: theme.spacing.large,
    marginBottom: theme.spacing.large,
  },
  heroIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,215,0,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: theme.colors.primary,
  },
  title: {
    fontSize: 28,
    marginTop: theme.spacing.medium,
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: theme.spacing.small,
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    textAlign: 'center',
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.medium,
    padding: theme.spacing.large,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  label: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.white,
    borderRadius: theme.radii.small,
    marginTop: theme.spacing.small,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  inputIcon: {
    padding: theme.spacing.medium,
  },
  input: {
    flex: 1,
    height: 50,
    paddingHorizontal: theme.spacing.small,
    fontFamily: theme.fonts.body,
    color: theme.colors.text,
  },
  error: {
    marginTop: theme.spacing.small,
    color: theme.colors.danger,
    fontFamily: theme.fonts.body,
  },
  successCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: theme.spacing.medium,
    padding: theme.spacing.small,
    borderRadius: 12,
    backgroundColor: 'rgba(26,86,50,0.1)',
  },
  successText: {
    marginLeft: theme.spacing.small,
    fontFamily: theme.fonts.body,
    color: theme.colors.secondary,
  },
  backLink: {
    marginTop: theme.spacing.medium,
    alignItems: 'center',
  },
  backText: {
    fontFamily: theme.fonts.body,
    color: theme.colors.accent,
  },
});

export default ForgotPasswordScreen;
