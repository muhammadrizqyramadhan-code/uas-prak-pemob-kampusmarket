import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProductCard from '../components/ProductCard';
import CategoryChip from '../components/CategoryChip';
import StatusView from '../components/StatusView';
import { fetchProducts } from '../api/products';
import { useWishlist } from '../context/WishlistContext';
import { colors, spacing, radius } from '../theme/colors';

const ALL_CATEGORY = 'Semua';

export default function HomeScreen({ navigation }) {
  const [status, setStatus] = useState('loading'); // loading | success | error
  const [errorMessage, setErrorMessage] = useState(null);
  const [products, setProducts] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(ALL_CATEGORY);

  const { toggleItem, isWishlisted } = useWishlist();

  const loadProducts = useCallback(async () => {
    setStatus('loading');
    setErrorMessage(null);
    try {
      const data = await fetchProducts({ limit: 100 });
      setProducts(data.products || []);
      setStatus('success');
    } catch (error) {
      setErrorMessage(error.message);
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const categories = useMemo(() => {
    const unique = new Set(products.map((item) => item.category));
    return [ALL_CATEGORY, ...Array.from(unique)];
  }, [products]);

  // useMemo supaya filtering tidak dihitung ulang setiap render kalau
  // dependency-nya tidak berubah. Ini yang membuat pencarian tetap ringan
  // walau daftar produk cukup banyak.
  const filteredProducts = useMemo(() => {
    const keyword = searchText.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === ALL_CATEGORY || product.category === selectedCategory;
      const matchesKeyword =
        !keyword || product.title.toLowerCase().includes(keyword);
      return matchesCategory && matchesKeyword;
    });
  }, [products, searchText, selectedCategory]);

  const renderItem = ({ item }) => (
    <ProductCard
      product={item}
      onPress={() => navigation.navigate('ProductDetail', { product: item })}
      onToggleWishlist={() => toggleItem(item)}
      isWishlisted={isWishlisted(item.id)}
    />
  );

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>Katalog Produk</Text>
        <TextInput
          value={searchText}
          onChangeText={setSearchText}
          placeholder="Cari nama produk..."
          placeholderTextColor={colors.textMuted}
          style={styles.searchInput}
        />

        <FlatList
          data={categories}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item}
          contentContainerStyle={styles.chipList}
          renderItem={({ item }) => (
            <CategoryChip
              label={item}
              selected={selectedCategory === item}
              onPress={() => setSelectedCategory(item)}
            />
          )}
        />
      </View>

      {status === 'loading' && <StatusView type="loading" />}

      {status === 'error' && (
        <StatusView type="error" message={errorMessage} onRetry={loadProducts} />
      )}

      {status === 'success' && filteredProducts.length === 0 && (
        <StatusView type="empty" message="Produk tidak ditemukan, coba kata kunci lain" />
      )}

      {status === 'success' && filteredProducts.length > 0 && (
        <FlatList
          data={filteredProducts}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderItem}
          numColumns={2}
          contentContainerStyle={styles.listContent}
          columnWrapperStyle={styles.columnWrapper}
          initialNumToRender={8}
          maxToRenderPerBatch={8}
          windowSize={7}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  searchInput: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    fontSize: 14,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  chipList: {
    paddingBottom: spacing.sm,
  },
  listContent: {
    paddingHorizontal: spacing.xs,
    paddingBottom: spacing.xl,
  },
  columnWrapper: {
    paddingHorizontal: spacing.xs,
  },
});
