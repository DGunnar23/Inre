import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { LogoMark } from '../components/LogoMark';
import { MetricCard } from '../components/MetricCard';
import { colors, radius, shadow } from '../lib/theme';

export function ProfileScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.profileCard}>
        <LogoMark size={118} />
        <Text style={styles.name}>INRE</Text>
        <Text style={styles.subtitle}>Mental träning för inre styrka, mål och fokus.</Text>
      </View>
      <View style={styles.metricsRow}>
        <MetricCard label="Nivå" value="4" helper="Stabil grund" />
        <MetricCard label="Pass" value="18" helper="slutförda" />
      </View>
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Din metod</Text>
        <Text style={styles.infoText}>Små pass, tydliga mål och daglig reflektion skapar kontinuerlig mental utveckling.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.cloud
  },
  content: {
    padding: 18,
    paddingBottom: 32
  },
  profileCard: {
    backgroundColor: colors.white,
    borderRadius: 34,
    padding: 26,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.line,
    ...shadow
  },
  name: {
    marginTop: 14,
    color: colors.midnight,
    fontSize: 42,
    fontWeight: '300',
    letterSpacing: 14
  },
  subtitle: {
    marginTop: 10,
    color: colors.muted,
    textAlign: 'center',
    fontSize: 15,
    lineHeight: 22,
    maxWidth: 260
  },
  metricsRow: {
    marginTop: 18,
    flexDirection: 'row',
    gap: 12
  },
  infoCard: {
    marginTop: 18,
    backgroundColor: colors.sand,
    padding: 20,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line
  },
  infoTitle: {
    color: colors.midnight,
    fontSize: 20,
    fontWeight: '900'
  },
  infoText: {
    marginTop: 8,
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22
  }
});
