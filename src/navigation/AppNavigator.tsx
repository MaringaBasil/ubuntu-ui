import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import SelectiveDisclosureScreen from '../screens/SelectiveDisclosureScreen';
import DocumentVaultScreen from '../screens/DocumentVaultScreen';
import VerificationPackScreen from '../screens/VerificationPackScreen';
import RenewServicesScreen from '../screens/RenewServicesScreen';
import DocumentScanGuideScreen from '../screens/DocumentScanGuideScreen';
import LivenessSelfieScreen from '../screens/LivenessSelfieScreen';
import TravelTimelineScreen from '../screens/TravelTimelineScreen';
import TravelRenewalScreen from '../screens/TravelRenewalScreen';
import BottomTabNavigator from './BottomTabNavigator';
import { useLanguage } from '../context/LanguageContext';
import ForgotPasswordScreen from '../screens/ForgotPasswordScreen';
import HealthRecordsScreen from '../screens/HealthRecordsScreen';
import JobCredentialsScreen from '../screens/JobCredentialsScreen';
import ServicesCatalogScreen from '../screens/ServicesCatalogScreen';
import ServiceDetailsScreen from '../screens/ServiceDetailsScreen';
import EditProfileScreen from '../screens/EditProfileScreen';
import ChangePasswordScreen from '../screens/ChangePasswordScreen';
import GuardiansScreen from '../screens/GuardiansScreen';

const Stack = createStackNavigator();

const AppNavigator = () => {
  const { t } = useLanguage();

  return (
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} options={{ title: t('forgotPasswordTitle') }} />
        <Stack.Screen name="Register" component={RegisterScreen} options={{ title: t('registerTitle') }} />
        <Stack.Screen name="Main" component={BottomTabNavigator} options={{ headerShown: false }} />
        <Stack.Screen name="EditProfile" component={EditProfileScreen} options={{ title: 'Edit Profile' }} />
        <Stack.Screen name="ChangePassword" component={ChangePasswordScreen} options={{ title: 'Change Password' }} />
        <Stack.Screen name="Guardians" component={GuardiansScreen} options={{ title: 'Trusted guardians' }} />
        <Stack.Screen name="SelectiveDisclosure" component={SelectiveDisclosureScreen} options={{ headerShown: false }} />
        <Stack.Screen name="DocumentVault" component={DocumentVaultScreen} options={{ title: t('documentVault') }} />
        <Stack.Screen name="VerificationPack" component={VerificationPackScreen} options={{ title: t('offlineVerificationPack') }} />
        <Stack.Screen name="RenewServices" component={RenewServicesScreen} options={{ title: t('renewServices') }} />
        <Stack.Screen name="HealthRecords" component={HealthRecordsScreen} options={{ title: t('healthRecordsTitle') }} />
        <Stack.Screen name="JobCredentials" component={JobCredentialsScreen} options={{ title: t('jobCredentialsTitle') }} />
        <Stack.Screen name="ServicesCatalog" component={ServicesCatalogScreen} options={{ title: t('serviceCatalogTitle') }} />
        <Stack.Screen
          name="ServiceDetails"
          component={ServiceDetailsScreen}
          options={({ route }) => ({
            title: route?.params?.title || t('serviceCatalogTitle'),
          })}
        />
        <Stack.Screen name="DocumentScanGuide" component={DocumentScanGuideScreen} options={{ title: t('scanQualityTitle') }} />
        <Stack.Screen name="LivenessSelfie" component={LivenessSelfieScreen} options={{ title: t('livenessTitle') }} />
        <Stack.Screen name="TravelTimeline" component={TravelTimelineScreen} options={{ title: t('travelTimeline') }} />
      <Stack.Screen
        name="TravelRenewal"
        component={TravelRenewalScreen}
        options={({ route }) => ({
          title:
            route?.params?.type === 'visa'
              ? t('visaRenewal')
              : route?.params?.type === 'license'
              ? t('licenseRenewal')
              : route?.params?.type === 'birth'
              ? t('birthCertificateRenewal')
              : t('passportRenewal'),
        })}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;
