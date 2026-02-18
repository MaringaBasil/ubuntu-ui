import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import Voice from 'react-native-voice';

const VoiceControl = () => {
  const [isListening, setIsListening] = useState(false);
  const [recognizedText, setRecognizedText] = useState('');

  useEffect(() => {
    Voice.onSpeechResults = onSpeechResults;
    return () => {
      Voice.destroy().then(Voice.removeAllListeners);
    };
  }, []);

  const onSpeechResults = (e) => {
    setRecognizedText(e.value[0]);
    // Simple command processing
    if (e.value[0].toLowerCase().includes('sassa status')) {
      alert('Simulating SASSA status check...');
      // In a real app, you would trigger the actual SASSA status check logic here
    }
  };

  const startListening = async () => {
    try {
      await Voice.start('en-US');
      setIsListening(true);
    } catch (e) {
      console.error(e);
    }
  };

  const stopListening = async () => {
    try {
      await Voice.stop();
      setIsListening(false);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.micButton, isListening ? styles.micButtonActive : {}]}
        onPress={isListening ? stopListening : startListening}
      >
        <Text style={styles.micText}>{isListening ? 'Listening...' : 'Tap to Speak'}</Text>
      </TouchableOpacity>
      <Text style={styles.recognizedText}>{recognizedText}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 20,
  },
  micButton: {
    backgroundColor: '#0275d8',
    borderRadius: 50,
    width: 100,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  micButtonActive: {
    backgroundColor: '#d9534f',
  },
  micText: {
    color: 'white',
    fontWeight: 'bold',
  },
  recognizedText: {
    marginTop: 10,
    fontSize: 16,
  },
});

export default VoiceControl;