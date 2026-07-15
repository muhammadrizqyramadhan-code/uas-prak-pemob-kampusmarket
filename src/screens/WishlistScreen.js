import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProductCard from '../components/ProductCard';
import StatusView from '../components/StatusView';
import { useWishlist } from '../context/WishlistContext';
import { colors, spacing } from '../theme/colors';

export default function WishlistScreen({ navigation }) {
  const { items, toggleItem, isWishlisted } = useWishlist();

  return (
    <SafeAreaView style={styles.screen}>
      <Text style={styles.title}>Wishlist Saya</Text>

      {items.length === 0 ? (
        <StatusView type="empty" message="Belum ada produk yang disimpan" />
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => String(item.id)}
          numColumns={2}
          contentContainerStyle={styles.listContent}
          columnWrapperStyle={styles.columnWrapper}
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onPress={() => navigation.navigate('ProductDetail', { product: item })}
              onToggleWishlist={() => toggleItem(item)}
              isWishlisted={isWishlisted(item.id)}
            />
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: spacing.md,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.text,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  listContent: {
    paddingHorizontal: spacing.xs,
    paddingBottom: spacing.xl,
  },
  columnWrapper: {
    paddingHorizontal: spacing.xs,
  },
});
