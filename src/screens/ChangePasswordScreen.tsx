import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Button from '../components/Button';
import Icon from '../components/Icon';
import ScreenBackdrop from '../components/ScreenBackdrop';
import theme from '../theme';

const ChangePasswordScreen = ({ navigation }) => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const handleSave = () => {
    const nextErrors: Record<string, string> = {};
    if (!currentPassword) nextErrors.currentPassword = 'Current password is required.';
    if (!newPassword) nextErrors.newPassword = 'New password is required.';
    if (newPassword && newPassword.length < 8) nextErrors.newPassword = 'Use at least 8 characters.';
    if (newPassword !== confirmPassword) nextErrors.confirmPassword = 'Passwords do not match.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    Alert.alert('Password updated', 'Your password was updated successfully.');
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <ScreenBackdrop />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Change password</Text>
        <Text style={styles.subtitle}>Use a strong password with at least 8 characters.</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Current password</Text>
          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              placeholder="Current password"
              value={currentPassword}
              onChangeText={setCurrentPassword}
              secureTextEntry={!showPassword}
              placeholderTextColor={theme.colors.muted}
            />
            <TouchableOpacity style={styles.eyeButton} onPress={() => setShowPassword(prev => !prev)}>
              <Icon name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={20} color={theme.colors.muted} />
            </TouchableOpacity>
          </View>
          {errors.currentPassword ? <Text style={styles.error}>{errors.currentPassword}</Text> : null}

          <Text style={styles.label}>New password</Text>
          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              placeholder="New password"
              value={newPassword}
              onChangeText={setNewPassword}
              secureTextEntry={!showPassword}
              placeholderTextColor={theme.colors.muted}
            />
            <TouchableOpacity style={styles.eyeButton} onPress={() => setShowPassword(prev => !prev)}>
              <Icon name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={20} color={theme.colors.muted} />
            </TouchableOpacity>
          </View>
          {errors.newPassword ? <Text style={styles.error}>{errors.newPassword}</Text> : null}

          <Text style={styles.label}>Confirm new password</Text>
          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              placeholder="Confirm new password"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry={!showPassword}
              placeholderTextColor={theme.colors.muted}
            />
            <TouchableOpacity style={styles.eyeButton} onPress={() => setShowPassword(prev => !prev)}>
              <Icon name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={20} color={theme.colors.muted} />
            </TouchableOpacity>
          </View>
          {errors.confirmPassword ? <Text style={styles.error}>{errors.confirmPassword}</Text> : null}
        </View>

        <Button title="Update password" onPress={handleSave} />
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
  inputRow: {
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 12,
    backgroundColor: theme.colors.white,
  },
  input: {
    flex: 1,
    paddingHorizontal: theme.spacing.small,
    paddingVertical: 10,
    fontFamily: theme.fonts.body,
    color: theme.colors.text,
  },
  eyeButton: {
    paddingHorizontal: theme.spacing.small,
  },
  error: {
    marginTop: 4,
    color: theme.colors.danger,
    fontFamily: theme.fonts.body,
  },
});

export default ChangePasswordScreen;
