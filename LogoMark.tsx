import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors } from '../lib/theme';

type LogoMarkProps = {
  size?: number;
  dark?: boolean;
};

export function LogoMark({ size = 132, dark = false }: LogoMarkProps) {
  const ringColor = dark ? 'rgba(255,255,255,0.20)' : 'rgba(212,175,55,0.24)';
  const peakColor = dark ? colors.white : colors.midnight;
  const lineWidth = Math.max(2, size * 0.018);

  return (
    <View style={[styles.root, { width: size, height: size }]}> 
      <View style={[styles.ring, { width: size * 0.94, height: size * 0.94, borderRadius: size, borderColor: ringColor, borderWidth: lineWidth, top: size * 0.03, left: size * 0.03 }]} />
      <View style={[styles.ring, { width: size * 0.68, height: size * 0.68, borderRadius: size, borderColor: ringColor, borderWidth: lineWidth, top: size * 0.16, left: size * 0.16 }]} />
      <View style={[styles.ring, { width: size * 0.42, height: size * 0.42, borderRadius: size, borderColor: ringColor, borderWidth: lineWidth, top: size * 0.29, left: size * 0.29 }]} />
      <View style={[styles.sun, { width: size * 0.18, height: size * 0.18, borderRadius: size, top: size * 0.32, left: size * 0.41 }]} />
      <View style={[styles.peakWrap, { width: size * 0.72, height: size * 0.48, bottom: size * 0.02, left: size * 0.14 }]}> 
        <View style={[styles.peakBar, { backgroundColor: peakColor, height: size * 0.065, width: size * 0.47, left: size * 0.04, top: size * 0.19, transform: [{ rotate: '-45deg' }] }]} />
        <View style={[styles.peakBar, { backgroundColor: peakColor, height: size * 0.065, width: size * 0.47, right: size * 0.04, top: size * 0.19, transform: [{ rotate: '45deg' }] }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center'
  },
  ring: {
    position: 'absolute',
    borderStyle: 'solid'
  },
  sun: {
    position: 'absolute',
    backgroundColor: colors.gold
  },
  peakWrap: {
    position: 'absolute'
  },
  peakBar: {
    position: 'absolute',
    borderRadius: 4
  }
});
