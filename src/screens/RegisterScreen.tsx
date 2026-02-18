import React, { useState, useEffect, useMemo } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Switch, Alert, ScrollView } from 'react-native';
import Icon from '../components/Icon';
import Button from '../components/Button';
import ScreenBackdrop from '../components/ScreenBackdrop';
import { checkSensorAvailability, createBiometricKeys } from '../utils/biometrics';
import { useLanguage } from '../context/LanguageContext';
import theme from '../theme';

const RegisterScreen = ({ navigation }) => {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [useBiometrics, setUseBiometrics] = useState(false);
  const [biometryType, setBiometryType] = useState(null);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const checkBiometrics = async () => {
      try {
        const { available, biometryType } = await checkSensorAvailability();
        if (available) {
          setBiometryType(biometryType);
        }
      } catch (error) {
        // Silently fail
      }
    };
    checkBiometrics();
  }, []);

  const passwordStrength = useMemo(() => {
    let score = 0;
    if (password.length >= 8) score += 1;
    if (password.length >= 12) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    if (score >= 4) return { label: 'Strong', color: theme.colors.secondary, value: 1 };
    if (score >= 2) return { label: 'Medium', color: theme.colors.primary, value: 0.66 };
    return { label: 'Weak', color: theme.colors.danger, value: 0.33 };
  }, [password]);

  const validate = () => {
    const newErrors = {};
    if (!name) newErrors.name = 'Name is required';
    if (!email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Email is invalid';
    if (!password) newErrors.password = 'Password is required';
    else if (password.length < 8) newErrors.password = 'Use at least 8 characters';
    if (!confirmPassword) newErrors.confirmPassword = 'Confirm your password';
    else if (password !== confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    if (!agreedToTerms) newErrors.terms = 'You must agree to the terms';
    return newErrors;
  };

  const handleRegister = async () => {
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsLoading(true);

    if (useBiometrics) {
      try {
        const { success, error } = await createBiometricKeys();
        if (!success) {
          Alert.alert('Biometrics Setup Failed', error || 'Unable to create biometric keys.');
          setIsLoading(false);
          return;
        }
      } catch (error) {
        Alert.alert('Biometrics Setup Error', 'Could not set up biometrics.');
        setIsLoading(false);
        return;
      }
    }

    setTimeout(() => {
      setIsLoading(false);
      if (useBiometrics) {
        Alert.alert('Registration Successful', 'You can now use your biometrics to log in.');
      } else {
        Alert.alert('Registration Successful', 'You can now log in with your credentials.');
      }
      navigation.navigate('Main');
    }, 1500);
  };

  return (
    <View style={styles.wrapper}>
      <ScreenBackdrop />
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <Icon name="shield-lock" size={52} color={theme.colors.accent} />
          <Text style={styles.title}>Create your Ubuntu Wallet</Text>
          <Text style={styles.subtitle}>Your information stays on your device and is shared only with your consent.</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Account details</Text>

          <Text style={styles.inputLabel}>Full name</Text>
          <View style={styles.inputContainer}>
            <Icon name="account-outline" size={20} color={theme.colors.muted} style={styles.icon} />
            <TextInput
              style={styles.input}
              placeholder="Full name"
              value={name}
              onChangeText={setName}
              placeholderTextColor={theme.colors.muted}
            />
          </View>
          {errors.name && <Text style={styles.error}>{errors.name}</Text>}

          <Text style={styles.inputLabel}>Email</Text>
          <View style={styles.inputContainer}>
            <Icon name="email-outline" size={20} color={theme.colors.muted} style={styles.icon} />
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
          {errors.email && <Text style={styles.error}>{errors.email}</Text>}

          <Text style={styles.inputLabel}>Password</Text>
          <View style={styles.inputContainer}>
            <Icon name="lock-outline" size={20} color={theme.colors.muted} style={styles.icon} />
            <TextInput
              style={styles.input}
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              placeholderTextColor={theme.colors.muted}
            />
            <TouchableOpacity style={styles.eyeButton} onPress={() => setShowPassword(prev => !prev)}>
              <Icon name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={20} color={theme.colors.muted} />
            </TouchableOpacity>
          </View>
          <View style={styles.strengthRow}>
            <View style={styles.strengthTrack}>
              <View style={[styles.strengthFill, { width: `${passwordStrength.value * 100}%`, backgroundColor: passwordStrength.color }]} />
            </View>
            <Text style={[styles.strengthLabel, { color: passwordStrength.color }]}>{passwordStrength.label}</Text>
          </View>
          {errors.password && <Text style={styles.error}>{errors.password}</Text>}

          <Text style={styles.inputLabel}>Confirm password</Text>
          <View style={styles.inputContainer}>
            <Icon name="lock-outline" size={20} color={theme.colors.muted} style={styles.icon} />
            <TextInput
              style={styles.input}
              placeholder="Confirm password"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry={!showConfirmPassword}
              placeholderTextColor={theme.colors.muted}
            />
            <TouchableOpacity style={styles.eyeButton} onPress={() => setShowConfirmPassword(prev => !prev)}>
              <Icon name={showConfirmPassword ? 'eye-off-outline' : 'eye-outline'} size={20} color={theme.colors.muted} />
            </TouchableOpacity>
          </View>
          {errors.confirmPassword && <Text style={styles.error}>{errors.confirmPassword}</Text>}

          <View style={styles.termsContainer}>
            <Switch
              value={agreedToTerms}
              onValueChange={setAgreedToTerms}
              trackColor={{ false: theme.colors.muted, true: theme.colors.primary }}
              thumbColor={theme.colors.white}
            />
            <Text style={styles.termsText}>I agree to the Terms and Conditions</Text>
          </View>
          {errors.terms && <Text style={styles.error}>{errors.terms}</Text>}
          {biometryType && (
            <View style={styles.biometricsContainer}>
              <Switch
                value={useBiometrics}
                onValueChange={setUseBiometrics}
                trackColor={{ false: theme.colors.muted, true: theme.colors.primary }}
                thumbColor={theme.colors.white}
              />
              <Text style={styles.biometricsText}>
                Enable {biometryType === 'FaceID' ? 'Face ID' : 'Fingerprint'}
              </Text>
            </View>
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Identity binding</Text>
          <Text style={styles.cardSubtitle}>Complete a guided scan and liveness selfie to secure your ID.</Text>
          <TouchableOpacity
            style={styles.actionRow}
            onPress={() => navigation.navigate('DocumentScanGuide', { docId: 'passport', docLabel: t('passport'), mode: 'mrz' })}
          >
            <Icon name="camera" size={20} color={theme.colors.accent} />
            <Text style={styles.actionText}>{t('scanQualityTitle')}</Text>
            <Icon name="chevron-right" size={20} color={theme.colors.muted} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionRow} onPress={() => navigation.navigate('LivenessSelfie')}>
            <Icon name="account-check" size={20} color={theme.colors.accent} />
            <Text style={styles.actionText}>{t('livenessTitle')}</Text>
            <Icon name="chevron-right" size={20} color={theme.colors.muted} />
          </TouchableOpacity>
        </View>

        <Button title="Register" onPress={handleRegister} disabled={isLoading} isLoading={isLoading} />
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.link}>Already have an account? Login</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: theme.spacing.large,
    backgroundColor: theme.colors.background,
  },
  hero: {
    alignItems: 'center',
    marginTop: theme.spacing.large,
    marginBottom: theme.spacing.medium,
  },
  title: {
    fontSize: 32,
    textAlign: 'center',
    marginBottom: theme.spacing.small,
    color: theme.colors.text,
    fontFamily: theme.fonts.heading,
  },
  subtitle: {
    textAlign: 'center',
    color: theme.colors.muted,
    fontFamily: theme.fonts.body,
    marginBottom: theme.spacing.large,
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.medium,
    padding: theme.spacing.large,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: theme.spacing.large,
  },
  cardTitle: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
    fontSize: theme.fontSizes.large,
    marginBottom: theme.spacing.small,
  },
  cardSubtitle: {
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    marginBottom: theme.spacing.small,
  },
  inputLabel: {
    marginTop: theme.spacing.small,
    fontFamily: theme.fonts.heading,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.white,
    borderRadius: theme.radii.small,
    marginBottom: theme.spacing.small,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  icon: {
    padding: theme.spacing.medium,
  },
  input: {
    flex: 1,
    height: 50,
    paddingHorizontal: theme.spacing.medium,
    color: theme.colors.text,
    fontFamily: theme.fonts.body,
  },
  eyeButton: {
    paddingHorizontal: theme.spacing.small,
  },
  strengthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.small,
  },
  strengthTrack: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    backgroundColor: theme.colors.border,
    marginRight: theme.spacing.small,
    overflow: 'hidden',
  },
  strengthFill: {
    height: 6,
    borderRadius: 3,
  },
  strengthLabel: {
    fontFamily: theme.fonts.heading,
    fontSize: theme.fontSizes.small,
  },
  termsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.small,
    marginTop: theme.spacing.small,
  },
  termsText: {
    marginLeft: theme.spacing.small,
    color: theme.colors.muted,
    fontFamily: theme.fonts.body,
  },
  biometricsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.medium,
  },
  biometricsText: {
    marginLeft: theme.spacing.small,
    color: theme.colors.muted,
    fontFamily: theme.fonts.body,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.small,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  actionText: {
    flex: 1,
    marginLeft: theme.spacing.small,
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
  },
  link: {
    color: theme.colors.accent,
    textAlign: 'center',
    marginTop: theme.spacing.medium,
    fontFamily: theme.fonts.body,
  },
  error: {
    color: theme.colors.danger,
    marginBottom: theme.spacing.small,
    marginLeft: theme.spacing.small,
    fontFamily: theme.fonts.body,
  },
});

export default RegisterScreen;
