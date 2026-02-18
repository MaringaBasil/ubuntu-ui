import React, { useEffect, useMemo, useState } from 'react';
import { Alert, ScrollView, Share, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from '../components/Icon';
import ScreenBackdrop from '../components/ScreenBackdrop';
import { useLanguage } from '../context/LanguageContext';
import theme from '../theme';

const ProfileScreen = ({ navigation, route }) => {
  const { t } = useLanguage();
  const [user, setUser] = useState({
    name: 'Naledi Khumalo',
    email: 'naledi.khumalo@example.com',
    idMasked: '****7089',
    dob: '31 Dec 1990',
    phone: '+27 72 555 0142',
    address: 'Soweto, Johannesburg',
    verified: true,
  });

  const guardians = [
    { name: 'Nomsa Dlamini', initials: 'ND', relation: 'Mother' },
    { name: 'Lebo Khumalo', initials: 'LK', relation: 'Brother' },
    { name: 'Ayanda Molefe', initials: 'AM', relation: 'Friend' },
  ];

  const guardianSlots = Array.from({ length: 5 }, (_, index) => guardians[index] || null);

  useEffect(() => {
    const updatedUser = route?.params?.updatedUser;
    if (updatedUser) {
      setUser(updatedUser);
      navigation.setParams({ updatedUser: undefined });
    }
  }, [navigation, route?.params?.updatedUser]);

  const profileDetails = useMemo(
    () => [
      { label: 'ID number', value: user.idMasked },
      { label: 'Date of birth', value: user.dob },
      { label: 'Mobile', value: user.phone },
      { label: 'Address', value: user.address },
    ],
    [user.address, user.dob, user.idMasked, user.phone]
  );

  const securityStats = [
    { label: 'Biometrics', value: 'Enabled' },
    { label: 'Guardians', value: `${guardians.length} of 5 added` },
    { label: 'Backup', value: 'Last updated 2 days ago' },
  ];

  const handleExportCredentials = async () => {
    try {
      await Share.share({
        title: t('export'),
        message: JSON.stringify({ user, guardians, profileDetails, securityStats }, null, 2),
      });
    } catch (error) {
      Alert.alert(t('export'), t('exportFailed'));
    }
  };

  const menuItems = [
    {
      title: 'Edit Profile',
      icon: 'account-edit-outline',
      onPress: () => navigation.navigate('EditProfile', { profile: user }),
    },
    {
      title: 'Change Password',
      icon: 'lock-reset',
      onPress: () => navigation.navigate('ChangePassword'),
    },
    {
      title: 'Share My ID',
      icon: 'qrcode-scan',
      onPress: () => navigation.navigate('SelectiveDisclosure', { request: t('showMyIdRequest') }),
    },
    {
      title: t('healthRecordsTitle'),
      icon: 'heart-pulse',
      onPress: () => navigation.navigate('HealthRecords'),
    },
    {
      title: t('jobCredentialsTitle'),
      icon: 'briefcase-outline',
      onPress: () => navigation.navigate('JobCredentials'),
    },
    {
      title: t('serviceCatalogTitle'),
      icon: 'folder-multiple-outline',
      onPress: () => navigation.navigate('ServicesCatalog'),
    },
    {
      title: t('documentVault'),
      icon: 'file-document-outline',
      onPress: () => navigation.navigate('DocumentVault'),
    },
    {
      title: t('offlineVerificationPack'),
      icon: 'qrcode',
      onPress: () => navigation.navigate('VerificationPack'),
    },
    {
      title: t('travelTimeline'),
      icon: 'airplane',
      onPress: () => navigation.navigate('TravelTimeline'),
    },
    {
      title: t('consentReceipts'),
      icon: 'history',
      onPress: () => navigation.navigate('TransactionHistory'),
    },
    {
      title: t('licenseRenewal'),
      icon: 'card-account-details-outline',
      onPress: () => navigation.navigate('TravelRenewal', { type: 'license', expiresOn: '2024-11-01' }),
    },
    {
      title: t('birthCertificateRenewal'),
      icon: 'file-certificate-outline',
      onPress: () => navigation.navigate('TravelRenewal', { type: 'birth', expiresOn: null }),
    },
    {
      title: t('scanQualityTitle'),
      icon: 'camera',
      onPress: () => navigation.navigate('DocumentScanGuide', { docId: 'passport', docLabel: t('passport'), mode: 'mrz' }),
    },
    {
      title: t('livenessTitle'),
      icon: 'account-check',
      onPress: () => navigation.navigate('LivenessSelfie'),
    },
    { title: 'Export Credentials', icon: 'export', onPress: () => handleExportCredentials() },
  ];

  const handleManageGuardians = () => {
    navigation.navigate('Guardians');
  };

  const handleLogout = () => {
    navigation.navigate('Login');
  };

  return (
    <View style={styles.container}>
      <ScreenBackdrop />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.profileHeader}>
        <View style={styles.avatarWrap}>
          <Icon name="account-circle" size={120} color={theme.colors.accent} />
        </View>
        <Text style={styles.userName}>{user.name}</Text>
        <Text style={styles.userEmail}>{user.email}</Text>
        {user.verified && (
          <View style={styles.verifiedPill}>
            <Icon name="check-decagram" size={14} color={theme.colors.secondary} />
            <Text style={styles.verifiedText}>Verified identity</Text>
          </View>
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Personal details</Text>
        {profileDetails.map(detail => (
          <View key={detail.label} style={styles.detailRow}>
            <Text style={styles.detailLabel}>{detail.label}</Text>
            <Text style={styles.detailValue}>{detail.value}</Text>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Trusted guardians</Text>
        <Text style={styles.cardSubtitle}>Add 5 people to help recover your account.</Text>
        <View style={styles.guardianRow}>
          {guardianSlots.map((guardian, index) => (
            <View
              key={`guardian-${index}`}
              style={[styles.guardianCircle, guardian ? styles.guardianActive : styles.guardianEmpty]}
            >
              <Text style={styles.guardianInitials}>{guardian ? guardian.initials : '+'}</Text>
            </View>
          ))}
        </View>
        <View style={styles.guardianList}>
          {guardians.map(guardian => (
            <View key={guardian.name} style={styles.guardianItem}>
              <Text style={styles.guardianName}>{guardian.name}</Text>
              <Text style={styles.guardianRelation}>{guardian.relation}</Text>
            </View>
          ))}
        </View>
        <TouchableOpacity style={styles.cardButton} onPress={handleManageGuardians}>
          <Text style={styles.cardButtonText}>Manage guardians</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Security status</Text>
        {securityStats.map(stat => (
          <View key={stat.label} style={styles.detailRow}>
            <Text style={styles.detailLabel}>{stat.label}</Text>
            <Text style={styles.detailValue}>{stat.value}</Text>
          </View>
        ))}
        <View style={styles.statusRow}>
          <Icon name="shield-check" size={18} color={theme.colors.secondary} />
          <Text style={styles.statusText}>Your wallet is encrypted and stored on your device.</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Quick actions</Text>
        {menuItems.map(item => (
          <TouchableOpacity key={item.title} style={styles.menuItem} onPress={item.onPress}>
            <Icon name={item.icon} size={22} color={theme.colors.text} />
            <Text style={styles.menuItemText}>{item.title}</Text>
            <Icon name="chevron-right" size={20} color={theme.colors.muted} />
          </TouchableOpacity>
        ))}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Icon name="logout" size={22} color={theme.colors.danger} />
          <Text style={styles.logoutText}>Log out</Text>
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
    padding: theme.spacing.large,
    paddingBottom: theme.spacing.large + 12,
    flexGrow: 1,
  },
  profileHeader: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.large,
    borderRadius: theme.radii.medium,
    alignItems: 'center',
  },
  avatarWrap: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: theme.colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: theme.colors.primary,
  },
  userName: {
    fontSize: theme.fontSizes.xlarge,
    marginTop: theme.spacing.medium,
    fontFamily: theme.fonts.heading,
    color: theme.colors.text,
  },
  userEmail: {
    fontSize: theme.fontSizes.medium,
    color: theme.colors.muted,
    marginTop: theme.spacing.small,
    fontFamily: theme.fonts.body,
  },
  verifiedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: theme.spacing.small,
    backgroundColor: 'rgba(26,86,50,0.12)',
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  verifiedText: {
    marginLeft: 6,
    color: theme.colors.secondary,
    fontFamily: theme.fonts.heading,
    fontSize: theme.fontSizes.small,
  },
  card: {
    marginTop: theme.spacing.large,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.medium,
    padding: theme.spacing.large,
    borderWidth: 1,
    borderColor: theme.colors.border,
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
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: theme.spacing.small,
  },
  detailLabel: {
    color: theme.colors.muted,
    fontFamily: theme.fonts.body,
  },
  detailValue: {
    color: theme.colors.text,
    fontFamily: theme.fonts.heading,
  },
  guardianRow: {
    flexDirection: 'row',
    marginTop: theme.spacing.medium,
    flexWrap: 'wrap',
  },
  guardianCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.small,
    marginBottom: theme.spacing.small,
  },
  guardianActive: {
    backgroundColor: theme.colors.primary,
  },
  guardianEmpty: {
    backgroundColor: theme.colors.white,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  guardianInitials: {
    color: theme.colors.accent,
    fontFamily: theme.fonts.heading,
  },
  guardianList: {
    marginTop: theme.spacing.small,
  },
  guardianItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  guardianName: {
    color: theme.colors.text,
    fontFamily: theme.fonts.heading,
  },
  guardianRelation: {
    color: theme.colors.muted,
    fontFamily: theme.fonts.body,
  },
  cardButton: {
    marginTop: theme.spacing.medium,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingVertical: 10,
    alignItems: 'center',
  },
  cardButtonText: {
    color: theme.colors.accent,
    fontFamily: theme.fonts.heading,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: theme.spacing.medium,
  },
  statusText: {
    marginLeft: theme.spacing.small,
    color: theme.colors.text,
    fontFamily: theme.fonts.body,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.small,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  menuItemText: {
    flex: 1,
    marginLeft: theme.spacing.medium,
    fontSize: theme.fontSizes.medium,
    color: theme.colors.text,
    fontFamily: theme.fonts.body,
  },
  logoutButton: {
    marginTop: theme.spacing.medium,
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoutText: {
    marginLeft: theme.spacing.small,
    color: theme.colors.danger,
    fontFamily: theme.fonts.heading,
  },
});

export default ProfileScreen;
