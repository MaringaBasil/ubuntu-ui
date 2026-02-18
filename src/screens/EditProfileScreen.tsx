import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Button from '../components/Button';
import ScreenBackdrop from '../components/ScreenBackdrop';
import theme from '../theme';

const EditProfileScreen = ({ route, navigation }) => {
  const profile = route?.params?.profile || {};
  const [form, setForm] = useState({
    name: profile.name || '',
    email: profile.email || '',
    phone: profile.phone || '',
    address: profile.address || '',
  });
  const [errors, setErrors] = useState({});

  const updateField = (key: string, value: string) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    const nextErrors: Record<string, string> = {};
    if (!form.name) nextErrors.name = 'Name is required.';
    if (!form.email) nextErrors.email = 'Email is required.';
    if (form.email && !/\S+@\S+\.\S+/.test(form.email)) nextErrors.email = 'Email is invalid.';
    if (!form.phone) nextErrors.phone = 'Phone is required.';
    if (!form.address) nextErrors.address = 'Address is required.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const updatedProfile = { ...profile, ...form };
    navigation.navigate('Main', { screen: 'Profile', params: { updatedUser: updatedProfile }, merge: true });
    Alert.alert('Profile updated', 'Your profile details were saved.');
  };

  return (
    <View style={styles.container}>
      <ScreenBackdrop />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Edit profile</Text>
        <Text style={styles.subtitle}>Update your contact information and address.</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Full name</Text>
          <TextInput
            style={styles.input}
            placeholder="Full name"
            value={form.name}
            onChangeText={(value) => updateField('name', value)}
            placeholderTextColor={theme.colors.muted}
          />
          {errors.name ? <Text style={styles.error}>{errors.name}</Text> : null}

          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="name@example.com"
            value={form.email}
            onChangeText={(value) => updateField('email', value)}
            autoCapitalize="none"
            keyboardType="email-address"
            placeholderTextColor={theme.colors.muted}
          />
          {errors.email ? <Text style={styles.error}>{errors.email}</Text> : null}

          <Text style={styles.label}>Phone</Text>
          <TextInput
            style={styles.input}
            placeholder="+27 72 555 0142"
            value={form.phone}
            onChangeText={(value) => updateField('phone', value)}
            placeholderTextColor={theme.colors.muted}
          />
          {errors.phone ? <Text style={styles.error}>{errors.phone}</Text> : null}

          <Text style={styles.label}>Address</Text>
          <TextInput
            style={styles.input}
            placeholder="Address"
            value={form.address}
            onChangeText={(value) => updateField('address', value)}
            placeholderTextColor={theme.colors.muted}
          />
          {errors.address ? <Text style={styles.error}>{errors.address}</Text> : null}
        </View>

        <Button title="Save changes" onPress={handleSave} />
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
  card: {
    marginTop: theme.spacing.large,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radii.medium,
    padding: theme.spacing.medium,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  label: {
    marginTop: theme.spacing.small,
    fontFamily: theme.fonts.heading,
    color: theme.colors.muted,
    fontSize: theme.fontSizes.small,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  input: {
    marginTop: 6,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 12,
    paddingHorizontal: theme.spacing.small,
    paddingVertical: 10,
    fontFamily: theme.fonts.body,
    color: theme.colors.text,
    backgroundColor: theme.colors.white,
  },
  error: {
    marginTop: 4,
    color: theme.colors.danger,
    fontFamily: theme.fonts.body,
  },
});

export default EditProfileScreen;
