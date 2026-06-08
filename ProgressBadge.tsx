import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../lib/theme';

type ProgressBadgeProps = {
  progress: number;
  size?: number;
};

export function ProgressBadge({ progress, size = 72 }: ProgressBadgeProps) {
  const markerRotation = `${Math.min(360, Math.max(0, progress * 3.6))}deg`;

  return (
    <View style={[styles.outer, { width: size, height: size, borderRadius: size / 2 }]}> 
      <View style={[styles.markerTrack, { transform: [{ rotate: markerRotation }] }]}> 
        <View style={styles.marker} />
      </View>
      <Text style={styles.progress}>{progress}%</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    borderWidth: 7,
    borderColor: colors.sand,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative'
  },
  markerTrack: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    alignItems: 'center'
  },
  marker: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.gold,
    marginTop: -8
  },
  progress: {
    color: colors.midnight,
    fontSize: 16,
    fontWeight: '800'
  }
});
