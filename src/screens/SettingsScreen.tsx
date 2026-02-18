import React, { useState, useEffect } from 'react';
import { Alert, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import Icon from '../components/Icon';
import LanguageToggle from '../components/LanguageToggle';
import ScreenBackdrop from '../components/ScreenBackdrop';
import { checkSensorAvailability, createBiometricKeys } from '../utils/biometrics';
import { useLanguage } from '../context/LanguageContext';
import theme from '../theme';

const SettingsScreen = ({ navigation }) => {
  const { t } = useLanguage();
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [biometricsEnabled, setBiometricsEnabled] = useState(false);
  const [lowDataMode, setLowDataMode] = useState(true);
  const [offlineMode, setOfflineMode] = useState(true);
  const [autoLock, setAutoLock] = useState(true);
  const [hapticsEnabled, setHapticsEnabled] = useState(true);
  const [biometryType, setBiometryType] = useState(null);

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

  const handleBiometricsToggle = async (value) => {
    setBiometricsEnabled(value);
    if (value) {
      try {
        const { success, error } = await createBiometricKeys();
        if (success) {
          Alert.alert('Biometrics Enabled', 'You can now use your biometrics to log in.');
        } else {
          Alert.alert('Biometrics Setup Failed', error || 'Unable to create biometric keys.');
          setBiometricsEnabled(false);
        }
      } catch (error) {
        Alert.alert('Biometrics Setup Error', 'Could not set up biometrics.');
        setBiometricsEnabled(false);
      }
    } else {
      Alert.alert('Biometrics Disabled', 'You have disabled biometrics for login.');
    }
  };

  const handlePrivacyPolicy = () => {
    Alert.alert(
      t('privacyPolicy'),
      'Your data stays encrypted on this device. We only share with your consent and you can revoke access at any time.'
    );
  };

  const handleSupport = () => {
    Alert.alert(
      t('support'),
      'Email support@ubuntuwallet.africa or visit the Help Center in the Services catalog.'
    );
  };

  const handleDataUsage = () => {
    const details = `Offline Mode: ${offlineMode ? 'On' : 'Off'}\nLow Data Mode: ${lowDataMode ? 'On' : 'Off'}\nSync: Secure background updates`;
    Alert.alert(t('dataUsage'), details);
  };

  return (
    <View style={styles.container}>
      <ScreenBackdrop />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>{t('settingsTitle')}</Text>
        <LanguageToggle />

      <Text style={styles.sectionTitle}>{t('accountSection')}</Text>
      <View style={styles.sectionCard}>
        <TouchableOpacity style={styles.settingItem} onPress={() => navigation.navigate('Profile')}>
          <View style={styles.settingIcon}>
            <Icon name="account-cog-outline" size={22} color={theme.colors.text} />
          </View>
          <View style={styles.settingBody}>
            <Text style={styles.settingText}>{t('profileSettings')}</Text>
            <Text style={styles.settingSubtext}>Update your contact and ID details.</Text>
          </View>
          <Icon name="chevron-right" size={20} color={theme.colors.muted} />
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>{t('networkSection')}</Text>
      <View style={styles.sectionCard}>
        <View style={styles.settingItem}>
          <View style={styles.settingIcon}>
            <Icon name="wifi-off" size={22} color={theme.colors.text} />
          </View>
          <View style={styles.settingBody}>
            <Text style={styles.settingText}>{t('offlineMode')}</Text>
            <Text style={styles.settingSubtext}>Keep credentials available without signal.</Text>
          </View>
          <Switch
            value={offlineMode}
            onValueChange={setOfflineMode}
            trackColor={{ false: theme.colors.muted, true: theme.colors.primary }}
            thumbColor={theme.colors.white}
          />
        </View>
        <View style={styles.settingItem}>
          <View style={styles.settingIcon}>
            <Icon name="signal" size={22} color={theme.colors.text} />
          </View>
          <View style={styles.settingBody}>
            <Text style={styles.settingText}>{t('lowDataMode')}</Text>
            <Text style={styles.settingSubtext}>Reduce payload sizes for slow networks.</Text>
          </View>
          <Switch
            value={lowDataMode}
            onValueChange={setLowDataMode}
            trackColor={{ false: theme.colors.muted, true: theme.colors.primary }}
            thumbColor={theme.colors.white}
          />
        </View>
        <TouchableOpacity style={styles.settingItem} onPress={handleDataUsage}>
          <View style={styles.settingIcon}>
            <Icon name="chart-line" size={22} color={theme.colors.text} />
          </View>
          <View style={styles.settingBody}>
            <Text style={styles.settingText}>{t('dataUsage')}</Text>
            <Text style={styles.settingSubtext}>View sync and sharing history.</Text>
          </View>
          <Icon name="chevron-right" size={20} color={theme.colors.muted} />
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>{t('securitySection')}</Text>
      <View style={styles.sectionCard}>
        <View style={styles.settingItem}>
          <View style={styles.settingIcon}>
            <Icon name="bell-outline" size={22} color={theme.colors.text} />
          </View>
          <View style={styles.settingBody}>
            <Text style={styles.settingText}>{t('notifications')}</Text>
            <Text style={styles.settingSubtext}>Stay informed about verification requests.</Text>
          </View>
          <Switch
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
            trackColor={{ false: theme.colors.muted, true: theme.colors.primary }}
            thumbColor={theme.colors.white}
          />
        </View>
        {biometryType && (
          <View style={styles.settingItem}>
            <View style={styles.settingIcon}>
              <Icon name={biometryType === 'FaceID' ? 'face-recognition' : 'fingerprint'} size={22} color={theme.colors.text} />
            </View>
            <View style={styles.settingBody}>
              <Text style={styles.settingText}>
                Enable {biometryType === 'FaceID' ? 'Face ID' : 'Fingerprint'}
              </Text>
              <Text style={styles.settingSubtext}>Quick secure access to your wallet.</Text>
            </View>
            <Switch
              value={biometricsEnabled}
              onValueChange={handleBiometricsToggle}
              trackColor={{ false: theme.colors.muted, true: theme.colors.primary }}
              thumbColor={theme.colors.white}
            />
          </View>
        )}
        <View style={styles.settingItem}>
          <View style={styles.settingIcon}>
            <Icon name="lock-check" size={22} color={theme.colors.text} />
          </View>
          <View style={styles.settingBody}>
            <Text style={styles.settingText}>{t('autoLock')}</Text>
            <Text style={styles.settingSubtext}>Lock after 60 seconds of inactivity.</Text>
          </View>
          <Switch
            value={autoLock}
            onValueChange={setAutoLock}
            trackColor={{ false: theme.colors.muted, true: theme.colors.primary }}
            thumbColor={theme.colors.white}
          />
        </View>
        <View style={styles.settingItem}>
          <View style={styles.settingIcon}>
            <Icon name="vibrate" size={22} color={theme.colors.text} />
          </View>
          <View style={styles.settingBody}>
            <Text style={styles.settingText}>{t('hapticConfirmation')}</Text>
            <Text style={styles.settingSubtext}>Feel secure taps on critical actions.</Text>
          </View>
          <Switch
            value={hapticsEnabled}
            onValueChange={setHapticsEnabled}
            trackColor={{ false: theme.colors.muted, true: theme.colors.primary }}
            thumbColor={theme.colors.white}
          />
        </View>
      </View>

      <Text style={styles.sectionTitle}>{t('supportSection')}</Text>
      <View style={styles.sectionCard}>
        <TouchableOpacity style={styles.settingItem} onPress={handlePrivacyPolicy}>
          <View style={styles.settingIcon}>
            <Icon name="shield-lock-outline" size={22} color={theme.colors.text} />
          </View>
          <View style={styles.settingBody}>
            <Text style={styles.settingText}>{t('privacyPolicy')}</Text>
            <Text style={styles.settingSubtext}>Understand how your data is handled.</Text>
          </View>
          <Icon name="chevron-right" size={20} color={theme.colors.muted} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingItem} onPress={handleSupport}>
          <View style={styles.settingIcon}>
            <Icon name="help-circle-outline" size={22} color={theme.colors.text} />
          </View>
          <View style={styles.settingBody}>
            <Text style={styles.settingText}>{t('support')}</Text>
            <Text style={styles.settingSubtext}>Get help from the Ubuntu Wallet team.</Text>
          </View>
          <Icon name="chevron-right" size={20} color={theme.colors.muted} />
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
  scroll: {
    flex: 1,
  },
  content: {
    paddingBottom: theme.spacing.large + 12,
    flexGrow: 1,
  },
  title: {
    fontSize: theme.fontSizes.xlarge,
    padding: theme.spacing.medium,
    backgroundColor: theme.colors.surface,
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
  },
  sectionTitle: {
    marginTop: theme.spacing.large,
    marginBottom: theme.spacing.small,
    marginHorizontal: theme.spacing.medium,
    color: theme.colors.muted,
    fontFamily: theme.fonts.heading,
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontSize: theme.fontSizes.small,
  },
  sectionCard: {
    marginHorizontal: theme.spacing.medium,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.medium,
    borderWidth: 1,
    borderColor: theme.colors.border,
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.medium,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  settingIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: theme.colors.white,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingBody: {
    flex: 1,
    marginLeft: theme.spacing.medium,
    marginRight: theme.spacing.small,
  },
  settingText: {
    fontSize: theme.fontSizes.medium,
    color: theme.colors.text,
    fontFamily: theme.fonts.heading,
  },
  settingSubtext: {
    marginTop: 2,
    color: theme.colors.muted,
    fontFamily: theme.fonts.body,
    fontSize: theme.fontSizes.small,
  },
});

export default SettingsScreen;
