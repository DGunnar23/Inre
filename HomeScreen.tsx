import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { LogoMark } from '../components/LogoMark';
import { MetricCard } from '../components/MetricCard';
import { colors, radius, shadow } from '../lib/theme';
import { sessions } from '../lib/data';

type HomeScreenProps = {
  onStartSession: () => void;
};

export function HomeScreen({ onStartSession }: HomeScreenProps) {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <LinearGradient colors={[colors.midnight, colors.petrol]} style={styles.hero}>
        <View>
          <Text style={styles.kicker}>INRE</Text>
          <Text style={styles.title}>Bygg din inre styrka.</Text>
          <Text style={styles.subtitle}>Ett dagligt system för fokus, målsättning och mental uthållighet.</Text>
          <Pressable style={styles.primaryButton} onPress={onStartSession}>
            <Text style={styles.primaryButtonText}>Starta dagens pass</Text>
          </Pressable>
        </View>
        <LogoMark dark size={130} />
      </LinearGradient>

      <View style={styles.metricsRow}>
        <MetricCard label="Streak" value="7" helper="dagar i rad" />
        <MetricCard label="Fokus" value="71%" helper="veckans mål" />
        <MetricCard label="Tid" value="2h" helper="tränat totalt" />
      </View>

      <Text style={styles.sectionTitle}>Rekommenderade pass</Text>
      <View style={styles.sessionList}>
        {sessions.map((session) => (
          <Pressable key={session.title} style={styles.sessionCard} onPress={onStartSession}>
            <View style={styles.sessionIcon}><Text style={styles.sessionIconText}>◎</Text></View>
            <View style={styles.sessionText}>
              <Text style={styles.sessionTitle}>{session.title}</Text>
              <Text style={styles.sessionMeta}>{session.minutes} min • {session.tag}</Text>
            </View>
            <Text style={styles.arrow}>→</Text>
          </Pressable>
        ))}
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
  hero: {
    minHeight: 250,
    borderRadius: 34,
    padding: 24,
    overflow: 'hidden',
    justifyContent: 'space-between',
    ...shadow
  },
  kicker: {
    color: colors.gold,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 2.4,
    marginBottom: 12
  },
  title: {
    color: colors.white,
    fontSize: 34,
    lineHeight: 39,
    fontWeight: '800',
    letterSpacing: -0.8,
    maxWidth: 260
  },
  subtitle: {
    marginTop: 12,
    color: 'rgba(255,255,255,0.78)',
    fontSize: 15,
    lineHeight: 22,
    maxWidth: 280
  },
  primaryButton: {
    marginTop: 22,
    alignSelf: 'flex-start',
    backgroundColor: colors.white,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: radius.pill
  },
  primaryButtonText: {
    color: colors.midnight,
    fontWeight: '800'
  },
  metricsRow: {
    marginTop: 18,
    flexDirection: 'row',
    gap: 10
  },
  sectionTitle: {
    marginTop: 26,
    marginBottom: 12,
    color: colors.midnight,
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.3
  },
  sessionList: {
    gap: 12
  },
  sessionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.line
  },
  sessionIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.sand,
    alignItems: 'center',
    justifyContent: 'center'
  },
  sessionIconText: {
    color: colors.gold,
    fontSize: 22,
    fontWeight: '800'
  },
  sessionText: {
    flex: 1
  },
  sessionTitle: {
    color: colors.midnight,
    fontSize: 16,
    fontWeight: '800'
  },
  sessionMeta: {
    marginTop: 4,
    color: colors.muted,
    fontSize: 13
  },
  arrow: {
    color: colors.gold,
    fontSize: 24
  }
});
