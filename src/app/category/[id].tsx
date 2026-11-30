import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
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

  // Find category by ID (nullish fallback)
  const category = categories.find((item) => item.id === id);

  // Filter products by categoryId
  const categoryProducts = products.filter(
    (product) => product.categoryId === id
  );

  // Handle ADD press with product-specific alert (A5 Requirement 5)
  const handleAddProduct = (product: Product) => {
    Alert.alert(
      'Cart Placeholder',
      `${product.name} (₹${product.price}) selected!\n\nCart and checkout are not part of this browsing milestone.`
    );
  };

  // Render product item for FlatList
  const renderProductItem = ({ item }: { item: Product }) => (
    <View style={styles.cardWrapper}>
      <ProductCard product={item} onAdd={handleAddProduct} />
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <Stack.Screen
        options={{
          title: category?.name ?? 'Category',
          headerBackTitle: 'Home',
        }}
      />

      {!category ? (
        // Requirement 4: Unknown category route displays a distinct "Category not found" view
        <View style={styles.notFoundContainer}>
          <Text style={styles.notFoundEmoji}>🔍</Text>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.notFoundSubtitle}>
            We could not find any campus category matching ID &quot;{id}&quot;.
          </Text>
          <Pressable
            style={styles.backButton}
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Return to Campus Home"
          >
            <Text style={styles.backButtonText}>← Back to Campus Home</Text>
          </Pressable>
        </View>
      ) : (
        // Requirement 1 & 2: Two-column FlatList with header and empty states
        <FlatList
          data={categoryProducts}
          renderItem={renderProductItem}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.columnWrapper}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View style={styles.headerContainer}>
              <View style={styles.badgeRow}>
                <Text style={styles.categoryBadge}>CAMPUS CATALOG</Text>
                <Text style={styles.idBadge}>#{category.id}</Text>
              </View>
              <Text style={styles.categoryTitle}>{category.name}</Text>
              <Text style={styles.itemCountText}>
                {categoryProducts.length}{' '}
                {categoryProducts.length === 1 ? 'essential item' : 'essential items'}{' '}
                available for pickup
              </Text>
            </View>
          }
          ListEmptyComponent={
            // Requirement 3: ListEmptyComponent explains a valid category having zero products
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyEmoji}>📦</Text>
              <Text style={styles.emptyTitle}>No items currently stocked</Text>
              <Text style={styles.emptyDescription}>
                Inventory for &quot;{category.name}&quot; is currently being replenished
                for the semester. Check back before midterms or explore another aisle.
              </Text>
              <Pressable
                style={styles.exploreOtherButton}
                onPress={() => router.back()}
                accessibilityRole="button"
                accessibilityLabel="Explore other categories"
              >
                <Text style={styles.exploreOtherText}>Explore Other Categories</Text>
              </Pressable>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  listContent: {
    padding: 16,
    paddingBottom: 32,
    flexGrow: 1,
  },
  headerContainer: {
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  categoryBadge: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0284C7',
    letterSpacing: 0.8,
  },
  idBadge: {
    fontSize: 10,
    fontWeight: '600',
    color: '#64748B',
    backgroundColor: '#E2E8F0',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  categoryTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
    marginTop: 4,
  },
  itemCountText: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 3,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  cardWrapper: {
    width: '48.5%',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
    paddingHorizontal: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginTop: 8,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 6,
    textAlign: 'center',
  },
  emptyDescription: {
    fontSize: 13,
    lineHeight: 20,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 20,
  },
  exploreOtherButton: {
    backgroundColor: '#0284C7',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  exploreOtherText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 13,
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
