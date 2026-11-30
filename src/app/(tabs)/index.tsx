import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  Keyboard,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import CategoryCard from '@/components/CategoryCard';
import { categories, type Category } from '@/data/categories';

export default function HomeScreen() {
  const router = useRouter();

  // Search state (controlled)
  const [searchQuery, setSearchQuery] = useState('');

  // Clear search input
  const clearSearch = () => {
    setSearchQuery('');
  };

  // Handle category press (router.push to dynamic [id] route)
  const handleCategoryPress = (category: Category) => {
    router.push({
      pathname: '/category/[id]',
      params: { id: category.id },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* CAMPUS STORE HEADER */}
      <View style={styles.header}>
        <View style={styles.topRow}>
          <View style={styles.brandContainer}>
            <Text style={styles.appName}>CAMPUSSTORE</Text>
            <Text style={styles.tagline}>Ready for your next class</Text>
          </View>
          <View style={styles.badgeContainer}>
            <Text style={styles.badgeEmoji}>🎓</Text>
          </View>
        </View>

        {/* LOCATION ROW */}
        <View style={styles.locationRow}>
          <Text style={styles.locationPin}>📍</Text>
          <View style={styles.locationDetails}>
            <Text style={styles.locationLabel}>Pickup Hub</Text>
            <Text style={styles.locationAddress}>
              North Campus • Student Center Hall
            </Text>
          </View>
        </View>
      </View>

      {/* CONTROLLED SEARCH SECTION */}
      <View style={styles.searchSection}>
        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search notebooks, lab gear, dorm essentials..."
            placeholderTextColor="#94A3B8"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCorrect={false}
            autoCapitalize="none"
            returnKeyType="search"
            accessibilityLabel="Search campus products"
            onSubmitEditing={() => Keyboard.dismiss()}
          />
          {searchQuery.length > 0 && (
            <Pressable
              onPress={clearSearch}
              style={styles.clearButton}
              accessibilityRole="button"
              accessibilityLabel="Clear search"
            >
              <Text style={styles.clearText}>✕</Text>
            </Pressable>
          )}
        </View>

        {searchQuery.trim().length > 0 && (
          <Text style={styles.searchPreview}>
            Searching for: {searchQuery}
          </Text>
        )}
      </View>

      {/* SCROLLABLE MAIN CONTENT */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* SHOP BY CATEGORY SECTION */}
        <View style={styles.categorySection}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionSubtitle}>
            Browse essential categories curated for college living and study.
          </Text>

          <View style={styles.categoryGrid}>
            {categories.map((category) => (
              <View key={category.id} style={styles.categoryWrapper}>
                <CategoryCard
                  category={category}
                  onPress={handleCategoryPress}
                />
              </View>
            ))}
          </View>
        </View>

        {/* CAMPUS HIGHLIGHTS BANNER */}
        <View style={styles.highlightCard}>
          <Text style={styles.highlightBadge}>CAMPUS PERKS</Text>
          <Text style={styles.highlightTitle}>Student Discounts & Free Hub Pickup</Text>
          <Text style={styles.highlightDescription}>
            Order daily study essentials between classes. Pick up at the Student
            Center Hub within minutes with your university ID card.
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
  header: {
    backgroundColor: '#1E293B',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandContainer: {
    flex: 1,
  },
  appName: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: 1.2,
    color: '#38BDF8',
  },
  tagline: {
    fontSize: 14,
    fontWeight: '500',
    color: '#CBD5E1',
    marginTop: 2,
  },
  badgeContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#334155',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  badgeEmoji: {
    fontSize: 22,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    backgroundColor: '#334155',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  locationPin: {
    fontSize: 18,
    marginRight: 8,
  },
  locationDetails: {
    flex: 1,
  },
  locationLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#94A3B8',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  locationAddress: {
    fontSize: 13,
    fontWeight: '600',
    color: '#F1F5F9',
    marginTop: 1,
  },
  searchSection: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 50,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#0F172A',
    paddingVertical: 0,
  },
  clearButton: {
    padding: 6,
    marginLeft: 4,
  },
  clearText: {
    fontSize: 15,
    color: '#64748B',
    fontWeight: '600',
  },
  searchPreview: {
    fontSize: 13,
    color: '#0284C7',
    fontWeight: '500',
    marginTop: 10,
    marginLeft: 4,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  categorySection: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: '#64748B',
    marginBottom: 16,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 14,
    marginHorizontal: -6,
  },
  categoryWrapper: {
    width: '33.3333%',
    paddingHorizontal: 6,
  },
  highlightCard: {
    marginHorizontal: 20,
    marginTop: 24,
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    borderRadius: 14,
    padding: 16,
  },
  highlightBadge: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1D4ED8',
    letterSpacing: 0.8,
    marginBottom: 6,
  },
  highlightTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E3A8A',
    marginBottom: 6,
  },
  highlightDescription: {
    fontSize: 13,
    lineHeight: 20,
    color: '#3B82F6',
  },
});
