import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Campus Hub Directory</Text>
          <Text style={styles.headerSubtitle}>
            Information, pickup spots, and guidelines for university students.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardEmoji}>📍</Text>
          <Text style={styles.cardTitle}>Store & Pickup Locations</Text>
          <Text style={styles.cardBody}>
            • <Text style={styles.bold}>North Campus Hub:</Text> Student Center, Ground Floor (Near Cafeteria){'\n'}
            • <Text style={styles.bold}>South Dorm Kiosk:</Text> Hostel Block 3 Lobby{'\n'}
            • <Text style={styles.bold}>Library Express Drop:</Text> Central Library 1st Floor
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardEmoji}>⏰</Text>
          <Text style={styles.cardTitle}>Operating Hours</Text>
          <Text style={styles.cardBody}>
            • <Text style={styles.bold}>Monday – Friday:</Text> 8:00 AM – 10:00 PM{'\n'}
            • <Text style={styles.bold}>Saturday & Sunday:</Text> 9:00 AM – 8:00 PM{'\n'}
            • <Text style={styles.bold}>Exam Weeks:</Text> 24/7 Express pickup for study snacks & tech
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardEmoji}>🎓</Text>
          <Text style={styles.cardTitle}>Student Verification</Text>
          <Text style={styles.cardBody}>
            Always show your university student ID card or digital student pass
            when collecting reserved items at any campus hub desk.
          </Text>
        </View>

        <View style={styles.footerBox}>
          <Text style={styles.footerText}>
            CampusStore Mobile • React Native & Expo Router
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0F172A',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 4,
    lineHeight: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  cardEmoji: {
    fontSize: 26,
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 8,
  },
  cardBody: {
    fontSize: 13,
    lineHeight: 22,
    color: '#334155',
  },
  bold: {
    fontWeight: '600',
    color: '#0F172A',
  },
  footerBox: {
    alignItems: 'center',
    marginTop: 16,
  },
  footerText: {
    fontSize: 12,
    color: '#94A3B8',
  },
});
