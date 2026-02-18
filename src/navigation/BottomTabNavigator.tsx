import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import TransactionHistoryScreen from '../screens/TransactionHistoryScreen';
import SettingsScreen from '../screens/SettingsScreen';
import Icon from '../components/Icon';
import { useLanguage } from '../context/LanguageContext';
import theme from '../theme';

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
  const { t } = useLanguage();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = 'home';
          } else if (route.name === 'Profile') {
            iconName = 'account';
          } else if (route.name === 'TransactionHistory') {
            iconName = 'history';
          } else if (route.name === 'Settings') {
            iconName = 'cog';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.muted,
        tabBarStyle: {
          backgroundColor: theme.colors.white,
          borderTopColor: theme.colors.border,
        },
        headerStyle: {
          backgroundColor: theme.colors.white,
          borderBottomColor: theme.colors.border,
        },
        headerTitleStyle: {
          color: theme.colors.text,
          fontFamily: theme.fonts.heading,
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: t('homeTitle'), tabBarLabel: t('homeTitle') }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: t('profileTitle'), tabBarLabel: t('profileTitle') }} />
      <Tab.Screen
        name="TransactionHistory"
        component={TransactionHistoryScreen}
        options={{ title: t('historyTitle'), tabBarLabel: t('historyTitle') }}
      />
      <Tab.Screen name="Settings" component={SettingsScreen} options={{ title: t('settingsTitle'), tabBarLabel: t('settingsTitle') }} />
    </Tab.Navigator>
  );
};

export default BottomTabNavigator;
