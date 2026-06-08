import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { LogoMark } from '../components/LogoMark';
import { colors, radius } from '../lib/theme';

const SESSION_SECONDS = 20 * 60;

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, '0');
  const rest = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${minutes}:${rest}`;
}

export function FocusScreen() {
  const [remaining, setRemaining] = useState(SESSION_SECONDS);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning || remaining <= 0) return;
    const timer = setInterval(() => {
      setRemaining((current) => Math.max(0, current - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, remaining]);

  useEffect(() => {
    if (remaining === 0) setIsRunning(false);
  }, [remaining]);

  const instruction = useMemo(() => {
    const step = Math.floor((SESSION_SECONDS - remaining) / 4) % 4;
    return ['Andas in lugn.', 'Håll fokus.', 'Andas ut tvivel.', 'Kom tillbaka till målet.'][step];
  }, [remaining]);

  return (
    <LinearGradient colors={[colors.midnight, colors.petrol]} style={styles.screen}>
      <View style={styles.header}>
        <View>
          <Text style={styles.kicker}>INRE • FOKUSPASS</Text>
          <Text style={styles.title}>Fokus & Närvaro</Text>
          <Text style={styles.meta}>20 min mental träning</Text>
        </View>
        <Pressable style={styles.closeButton} onPress={() => setRemaining(SESSION_SECONDS)}>
          <Text style={styles.closeText}>↺</Text>
        </Pressable>
      </View>

      <View style={styles.centerpiece}>
        <LogoMark dark size={220} />
        <Text style={styles.timer}>{formatTime(remaining)}</Text>
        <Text style={styles.instruction}>{instruction}</Text>
      </View>

      <View style={styles.controls}>
        <Pressable style={styles.secondaryControl} onPress={() => setRemaining(Math.max(0, remaining - 60))}>
          <Text style={styles.secondaryControlText}>−1</Text>
        </Pressable>
        <Pressable style={styles.mainControl} onPress={() => setIsRunning((value) => !value)}>
          <Text style={styles.mainControlText}>{isRunning ? 'Pausa' : 'Starta'}</Text>
        </Pressable>
        <Pressable style={styles.secondaryControl} onPress={() => setRemaining(Math.min(SESSION_SECONDS, remaining + 60))}>
          <Text style={styles.secondaryControlText}>+1</Text>
        </Pressable>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 22,
    paddingTop: 28
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start'
  },
  kicker: {
    color: colors.gold,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.8
  },
  title: {
    marginTop: 10,
    color: colors.white,
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.5
  },
  meta: {
    marginTop: 6,
    color: 'rgba(255,255,255,0.72)',
    fontSize: 14
  },
  closeButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.10)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)'
  },
  closeText: {
    color: colors.white,
    fontSize: 22
  },
  centerpiece: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  timer: {
    color: colors.white,
    fontSize: 58,
    fontWeight: '800',
    letterSpacing: -2,
    marginTop: 20
  },
  instruction: {
    color: 'rgba(255,255,255,0.78)',
    fontSize: 16,
    marginTop: 8,
    textAlign: 'center'
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
    marginBottom: 14
  },
  secondaryControl: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.10)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)'
  },
  secondaryControlText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '800'
  },
  mainControl: {
    minWidth: 132,
    height: 58,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white
  },
  mainControlText: {
    color: colors.midnight,
    fontSize: 16,
    fontWeight: '900'
  }
});
