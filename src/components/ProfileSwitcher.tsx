import React, { useState } from 'react';
import { Alert, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { checkSensorAvailability, promptBiometrics } from '../utils/biometrics';
import theme from '../theme';

const ProfileSwitcher = () => {
  const [modalVisible, setModalVisible] = useState(false);

  const handleSwitchProfile = async () => {
    try {
      const { available } = await checkSensorAvailability();
      if (available) {
        const { success, error } = await promptBiometrics({
          promptMessage: 'Confirm your identity to switch profiles',
        });
        if (success) {
          // In a real app, you would then prompt for the second factor (PIN or voiceprint)
          // and then switch the profile.
          Alert.alert('Authentication Successful', 'Profile switched (simulation).');
          setModalVisible(false);
        } else {
          Alert.alert('Authentication Failed', error || 'Please try again.');
        }
      } else {
        Alert.alert('Biometrics not available');
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <View>
      <TouchableOpacity style={styles.switcher} onPress={() => setModalVisible(true)}>
        <Text style={styles.switcherText}>Switch Profile</Text>
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalView}>
            <Text style={styles.modalTitle}>Trusted Helper Mode</Text>
            <Text style={styles.modalText}>
              To switch to another profile, you need to authenticate.
            </Text>
            <TouchableOpacity style={styles.authButton} onPress={handleSwitchProfile}>
              <Text style={styles.authButtonText}>Authenticate with Biometrics</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.cancelButton} onPress={() => setModalVisible(false)}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  switcher: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
  },
  switcherText: {
    color: theme.colors.accent,
    fontFamily: theme.fonts.heading,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalView: {
    backgroundColor: theme.colors.surface,
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    marginBottom: 15,
    color: theme.colors.text,
    fontFamily: theme.fonts.heading,
  },
  modalText: {
    marginBottom: 20,
    textAlign: 'center',
    color: theme.colors.muted,
    fontFamily: theme.fonts.body,
  },
  authButton: {
    backgroundColor: theme.colors.accent,
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  authButtonText: {
    color: theme.colors.white,
    fontFamily: theme.fonts.heading,
  },
  cancelButton: {
    backgroundColor: theme.colors.danger,
    padding: 10,
    borderRadius: 5,
  },
  cancelButtonText: {
    color: theme.colors.white,
    fontFamily: theme.fonts.body,
  },
});

export default ProfileSwitcher;
