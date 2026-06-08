import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, shadow } from '../lib/theme';

export type TabId = 'hem' | 'pass' | 'mal' | 'profil';

const tabs: { id: TabId; label: string; icon: string }[] = [
  { id: 'hem', label: 'Hem', icon: '⌂' },
  { id: 'pass', label: 'Pass', icon: '◉' },
  { id: 'mal', label: 'Mål', icon: '◎' },
  { id: 'profil', label: 'Profil', icon: '◌' }
];

type TabBarProps = {
  active: TabId;
  onChange: (tab: TabId) => void;
};

export function TabBar({ active, onChange }: TabBarProps) {
  return (
    <View style={styles.wrap}>
      {tabs.map((tab) => {
        const isActive = tab.id === active;
        return (
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected: isActive }}
            key={tab.id}
            onPress={() => onChange(tab.id)}
            style={[styles.tab, isActive && styles.activeTab]}
          >
            <Text style={[styles.icon, isActive && styles.activeText]}>{tab.icon}</Text>
            <Text style={[styles.label, isActive && styles.activeText]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    gap: 6,
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    marginHorizontal: 18,
    marginBottom: 16,
    padding: 8,
    borderWidth: 1,
    borderColor: colors.line,
    ...shadow
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 9,
    borderRadius: radius.md
  },
  activeTab: {
    backgroundColor: colors.sand
  },
  icon: {
    fontSize: 19,
    color: colors.muted,
    lineHeight: 22
  },
  label: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: '700',
    marginTop: 2
  },
  activeText: {
    color: colors.gold
  }
});
