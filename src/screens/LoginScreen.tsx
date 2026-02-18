import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert, ScrollView, Switch, Image } from 'react-native';
import Icon from '../components/Icon';
import Button from '../components/Button';
import ScreenBackdrop from '../components/ScreenBackdrop';
import { checkSensorAvailability, promptBiometrics } from '../utils/biometrics';
import { useLanguage } from '../context/LanguageContext';
import theme from '../theme';

const logoImage = require('../assets/logo.png');

const LoginScreen = ({ navigation }) => {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [biometryType, setBiometryType] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [socialProvider, setSocialProvider] = useState<string | null>(null);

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

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Invalid Input', 'Please enter both email and password.');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      Alert.alert('Invalid Email', 'Please enter a valid email address.');
      return;
    }
    setIsLoading(true);
    setSocialProvider(null);
    setTimeout(() => {
      setIsLoading(false);
      navigation.navigate('Main');
    }, 1500);
  };

  const handleBiometricLogin = async () => {
    try {
      const { success, error } = await promptBiometrics({
        promptMessage: 'Log in with your biometrics',
        cancelButtonText: 'Use Password',
      });

      if (success) {
        navigation.navigate('Main');
      } else {
        Alert.alert('Authentication Failed', error || 'Could not verify your identity.');
      }
    } catch (error) {
      Alert.alert('Authentication Error', 'Biometrics may not be set up on this device.');
    }
  };

  const handleForgotPassword = () => {
    navigation.navigate('ForgotPassword');
  };

  const handleSocialLogin = (provider) => {
    setSocialProvider(provider);
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setSocialProvider(null);
      navigation.navigate('Main');
    }, 1200);
  };

  return (
    <View style={styles.container}>
      <ScreenBackdrop />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <Image
            source={logoImage}
            style={styles.logoImage}
            resizeMode="contain"
            accessibilityLabel={`${t('appName')} logo`}
          />
          <Text style={styles.tagline}>Secure identity wallet for modern Africa</Text>
          <Text style={styles.safeNote}>Your information is encrypted and stays on your device.</Text>
          <View style={styles.detailRow}>
            {[
              { label: 'Encrypted vault', icon: 'shield-check' },
              { label: 'Passport renewals', icon: 'book-open-page-variant' },
              { label: 'Offline verification', icon: 'wifi-off' },
            ].map(item => (
              <View key={item.label} style={styles.detailItem}>
                <Icon name={item.icon} size={16} color={theme.colors.accent} />
                <Text style={styles.detailText}>{item.label}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Sign in</Text>
          <Text style={styles.cardSubtitle}>Use your credentials or biometrics to continue.</Text>
          <View style={styles.cardDivider} />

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

          <View style={styles.rememberRow}>
            <View style={styles.rememberTextGroup}>
              <Text style={styles.rememberTitle}>Remember me</Text>
              <Text style={styles.rememberSubtitle}>Stay signed in on this device.</Text>
            </View>
            <Switch
              value={rememberMe}
              onValueChange={setRememberMe}
              trackColor={{ false: theme.colors.muted, true: theme.colors.primary }}
              thumbColor={theme.colors.white}
            />
          </View>

          <Button title="Login" onPress={handleLogin} disabled={isLoading} isLoading={isLoading} />
          {isLoading && (
            <Text style={styles.loaderText}>
              {socialProvider ? `Signing in with ${socialProvider}...` : 'Signing in securely...'}
            </Text>
          )}
          {biometryType && !isLoading && (
            <TouchableOpacity style={styles.biometricButton} onPress={handleBiometricLogin}>
              <Icon name={biometryType === 'FaceID' ? 'face-recognition' : 'fingerprint'} size={24} color={theme.colors.accent} />
              <Text style={styles.biometricText}>
                Log in with {biometryType === 'FaceID' ? 'Face ID' : 'Fingerprint'}
              </Text>
            </TouchableOpacity>
          )}
          <View style={styles.footer}>
            <TouchableOpacity onPress={handleForgotPassword} style={styles.footerLink}>
              <Text style={styles.link}>Forgot Password?</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('Register')} style={styles.footerLink}>
              <Text style={styles.link}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.socialLoginContainer}>
          <Text style={styles.socialLoginText}>Or continue with</Text>
          <View style={styles.socialButtons}>
            <TouchableOpacity
              style={[styles.socialButton, isLoading && styles.socialButtonDisabled]}
              onPress={() => handleSocialLogin('Google')}
              disabled={isLoading}
            >
              <Icon name="google" size={24} color="#DB4437" />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.socialButton, isLoading && styles.socialButtonDisabled]}
              onPress={() => handleSocialLogin('Apple')}
              disabled={isLoading}
            >
              <Icon name="apple" size={24} color="#000000" />
            </TouchableOpacity>
          </View>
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
    padding: theme.spacing.medium,
    paddingBottom: theme.spacing.medium + 8,
  },
  hero: {
    alignItems: 'center',
    marginTop: theme.spacing.medium,
  },
  logoImage: {
    width: 320,
    height: 220,
  },
  logo: {
    fontSize: 32,
    textAlign: 'center',
    marginTop: theme.spacing.small,
    color: theme.colors.text,
    fontFamily: theme.fonts.heading,
  },
  tagline: {
    marginTop: 6,
    color: theme.colors.muted,
    fontFamily: theme.fonts.body,
    textAlign: 'center',
  },
  safeNote: {
    marginTop: 6,
    color: theme.colors.text,
    fontFamily: theme.fonts.body,
    textAlign: 'center',
  },
  detailRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: theme.spacing.small,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
    margin: 4,
  },
  detailText: {
    marginLeft: 6,
    fontFamily: theme.fonts.body,
    color: theme.colors.text,
    fontSize: theme.fontSizes.small,
  },
  card: {
    marginTop: theme.spacing.medium,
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
    textAlign: 'center',
  },
  cardSubtitle: {
    marginTop: 6,
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    textAlign: 'center',
  },
  cardDivider: {
    height: 1,
    backgroundColor: theme.colors.border,
    marginVertical: theme.spacing.small,
  },
  inputLabel: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 6,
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
    height: 46,
    paddingHorizontal: theme.spacing.medium,
    color: theme.colors.text,
    fontFamily: theme.fonts.body,
  },
  eyeButton: {
    paddingHorizontal: theme.spacing.small,
  },
  rememberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.small,
  },
  rememberTextGroup: {
    flex: 1,
    marginRight: theme.spacing.small,
  },
  rememberTitle: {
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
  },
  rememberSubtitle: {
    marginTop: 4,
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
  },
  loaderText: {
    marginTop: theme.spacing.small,
    textAlign: 'center',
    fontFamily: theme.fonts.body,
    color: theme.colors.muted,
  },
  footer: {
    alignItems: 'center',
    marginTop: theme.spacing.small,
  },
  footerLink: {
    marginTop: 6,
  },
  link: {
    color: theme.colors.accent,
    fontWeight: '600',
    fontFamily: theme.fonts.body,
    textAlign: 'center',
  },
  biometricButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: theme.spacing.small,
  },
  biometricText: {
    marginLeft: theme.spacing.small,
    color: theme.colors.accent,
    fontWeight: '600',
    fontSize: theme.fontSizes.medium,
    fontFamily: theme.fonts.body,
  },
  socialLoginContainer: {
    marginTop: theme.spacing.medium,
    alignItems: 'center',
  },
  socialLoginText: {
    color: theme.colors.muted,
    marginBottom: theme.spacing.medium,
    fontFamily: theme.fonts.body,
  },
  socialButtons: {
    flexDirection: 'row',
  },
  socialButton: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 52,
    height: 52,
    borderRadius: 26,
    marginHorizontal: theme.spacing.small,
    backgroundColor: theme.colors.surface,
  },
  socialButtonDisabled: {
    opacity: 0.6,
  },
});

export default LoginScreen;
