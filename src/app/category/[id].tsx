import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';
import ProductCard from '@/components/ProductCard';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const category = categories.find((item) => item.id === id);

  // Filter products by categoryId (A4 Requirement 5)
  const categoryProducts = products.filter(
    (product) => product.categoryId === id
  );

  // Handle ADD press with product-specific alert (A4 Requirement 6)
  const handleAddProduct = (product: Product) => {
    Alert.alert(
      'Added to Cart (Preview)',
      `${product.name} (₹${product.price}) has been selected!\n\nNote: Cart checkout and payment are coming in a future update.`
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <Stack.Screen
        options={{
          title: category?.name ?? 'Category',
          headerBackTitle: 'Home',
        }}
      />

      {!category ? (
        // Unknown category handling (A4 Requirement 7)
        <View style={styles.notFoundContainer}>
          <Text style={styles.notFoundEmoji}>🔍</Text>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.notFoundSubtitle}>
            We couldn't find any campus category with ID &quot;{id}&quot;.
          </Text>
          <Pressable
            style={styles.backButton}
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Return to Home"
          >
            <Text style={styles.backButtonText}>← Back to Campus Home</Text>
          </Pressable>
        </View>
      ) : (
        // Category screen rendering filtered ProductCards with ScrollView + map (A4 Requirement 5)
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.headerInfo}>
            <Text style={styles.categoryBadge}>CAMPUS AISLE</Text>
            <Text style={styles.categoryTitle}>{category.name}</Text>
            <Text style={styles.productCount}>
              {categoryProducts.length} {categoryProducts.length === 1 ? 'item' : 'items'} available
            </Text>
          </View>

          <View style={styles.productGrid}>
            {categoryProducts.map((product) => (
              <View key={product.id} style={styles.productWrapper}>
                <ProductCard
                  product={product}
                  onAdd={handleAddProduct}
                />
              </View>
            ))}
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  headerInfo: {
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  categoryBadge: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0284C7',
    letterSpacing: 0.8,
  },
  categoryTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
    marginTop: 2,
  },
  productCount: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
    rowGap: 14,
  },
  productWrapper: {
    width: '50%',
    paddingHorizontal: 6,
  },
  notFoundContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  notFoundEmoji: {
    fontSize: 56,
    marginBottom: 16,
  },
  notFoundTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 8,
  },
  notFoundSubtitle: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  backButton: {
    backgroundColor: '#1E293B',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
});
