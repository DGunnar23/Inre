import React, { useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet, View } from 'react-native';
import { colors } from './src/lib/theme';
import { TabBar, TabId } from './src/components/TabBar';
import { FocusScreen } from './src/screens/FocusScreen';
import { GoalsScreen } from './src/screens/GoalsScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('hem');

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle={activeTab === 'pass' ? 'light-content' : 'dark-content'} />
      <View style={styles.shell}>
        <View style={styles.content}>
          {activeTab === 'hem' && <HomeScreen onStartSession={() => setActiveTab('pass')} />}
          {activeTab === 'pass' && <FocusScreen />}
          {activeTab === 'mal' && <GoalsScreen />}
          {activeTab === 'profil' && <ProfileScreen />}
        </View>
        <TabBar active={activeTab} onChange={setActiveTab} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.cloud
  },
  shell: {
    flex: 1,
    backgroundColor: colors.cloud
  },
  content: {
    flex: 1
  }
});
