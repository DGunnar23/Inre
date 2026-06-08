import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ProgressBadge } from '../components/ProgressBadge';
import { colors, radius, shadow } from '../lib/theme';
import { dailyHabits, goals } from '../lib/data';

export function GoalsScreen() {
  const [habitState, setHabitState] = useState(dailyHabits);

  const completedCount = habitState.filter((item) => item.done).length;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View>
          <Text style={styles.kicker}>MINA MÅL</Text>
          <Text style={styles.title}>Bygg din inre styrka. Steg för steg.</Text>
        </View>
        <Pressable style={styles.plusButton}>
          <Text style={styles.plus}>＋</Text>
        </Pressable>
      </View>

      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View>
            <Text style={styles.label}>Fokusmål</Text>
            <Text style={styles.cardTitle}>Träna fokus varje dag</Text>
            <Text style={styles.detail}>{completedCount} av 7 dagar klara</Text>
          </View>
          <ProgressBadge progress={Math.round((completedCount / 7) * 100)} />
        </View>

        <View style={styles.daysRow}>
          {habitState.map((item, index) => (
            <Pressable
              key={`${item.day}-${index}`}
              style={[styles.day, item.done && styles.doneDay]}
              onPress={() => setHabitState((days) => days.map((day, dayIndex) => dayIndex === index ? { ...day, done: !day.done } : day))}
            >
              <Text style={[styles.dayText, item.done && styles.doneDayText]}>{item.day}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      {goals.slice(1).map((goal) => (
        <View style={styles.card} key={goal.id}>
          <View style={styles.cardHeader}>
            <View style={styles.flexText}>
              <Text style={styles.label}>{goal.label}</Text>
              <Text style={styles.cardTitle}>{goal.title}</Text>
              <Text style={styles.detail}>{goal.detail}</Text>
            </View>
            <ProgressBadge progress={goal.progress} />
          </View>
          <View style={styles.chart}>
            <View style={[styles.chartLine, { width: '18%', transform: [{ rotate: '-8deg' }] }]} />
            <View style={[styles.chartLine, { width: '22%', transform: [{ rotate: '8deg' }] }]} />
            <View style={[styles.chartLine, { width: '24%', transform: [{ rotate: '-5deg' }] }]} />
            <Text style={styles.flag}>⚑</Text>
          </View>
        </View>
      ))}

      <View style={styles.quoteCard}>
        <Text style={styles.quoteMark}>“</Text>
        <Text style={styles.quote}>Disciplin idag är frihet imorgon.</Text>
        <Text style={styles.quoteAuthor}>– Okänd</Text>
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
    paddingBottom: 34
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 18
  },
  kicker: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.6,
    textTransform: 'uppercase'
  },
  title: {
    marginTop: 10,
    color: colors.midnight,
    fontSize: 31,
    lineHeight: 36,
    fontWeight: '900',
    letterSpacing: -0.8,
    maxWidth: 280
  },
  plusButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white
  },
  plus: {
    color: colors.midnight,
    fontSize: 22
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: colors.line,
    ...shadow
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12
  },
  flexText: {
    flex: 1
  },
  label: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.4,
    textTransform: 'uppercase'
  },
  cardTitle: {
    color: colors.midnight,
    fontSize: 18,
    lineHeight: 23,
    fontWeight: '900',
    marginTop: 8
  },
  detail: {
    color: colors.muted,
    fontSize: 13,
    marginTop: 4
  },
  daysRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    marginTop: 20
  },
  day: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.sand,
    alignItems: 'center',
    justifyContent: 'center'
  },
  doneDay: {
    backgroundColor: colors.gold
  },
  dayText: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: '900'
  },
  doneDayText: {
    color: colors.white
  },
  chart: {
    height: 72,
    marginTop: 22,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden'
  },
  chartLine: {
    height: 3,
    backgroundColor: colors.petrol,
    borderRadius: 3,
    marginRight: -2
  },
  flag: {
    marginLeft: 8,
    color: colors.midnight,
    fontSize: 22
  },
  quoteCard: {
    backgroundColor: colors.sand,
    borderRadius: radius.lg,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.line
  },
  quoteMark: {
    color: colors.gold,
    fontSize: 36,
    lineHeight: 36,
    fontWeight: '900'
  },
  quote: {
    color: colors.midnight,
    fontSize: 18,
    fontWeight: '800',
    lineHeight: 25
  },
  quoteAuthor: {
    color: colors.muted,
    marginTop: 8,
    fontSize: 13
  }
});
