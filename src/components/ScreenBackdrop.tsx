import React from 'react';
import { StyleSheet, View } from 'react-native';
const ScreenBackdrop = () => {
  return (
    <View pointerEvents="none" style={styles.container}>
      <View style={styles.sun} />
      <View style={styles.ring} />
      <View style={styles.diamond} />
      <View style={styles.dot} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  sun: {
    position: 'absolute',
    top: -60,
    right: -30,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(255,215,0,0.12)',
  },
  ring: {
    position: 'absolute',
    top: 120,
    left: -40,
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 2,
    borderColor: 'rgba(26,86,50,0.18)',
  },
  diamond: {
    position: 'absolute',
    bottom: 120,
    right: -30,
    width: 120,
    height: 120,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: 'rgba(27,27,75,0.16)',
    transform: [{ rotate: '45deg' }],
  },
  dot: {
    position: 'absolute',
    bottom: 40,
    left: 30,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: 'rgba(62,39,35,0.2)',
  },
});

export default ScreenBackdrop;
