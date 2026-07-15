import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { colors, radius, spacing } from '../theme/colors';
import { formatRupiah } from '../utils/currency';

// Kartu produk reusable. Dipakai di FlatList Katalog dan bisa dipakai lagi
// di halaman lain (misalnya Wishlist) supaya tampilan tetap konsisten.
export default function ProductCard({ product, onPress, onToggleWishlist, isWishlisted }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image source={{ uri: product.thumbnail }} style={styles.image} resizeMode="cover" />

      <View style={[styles.badgeContainer, product.condition === 'Baru' ? styles.badgeNew : styles.badgeUsed]}>
        <Text style={styles.badgeText}>{product.condition === 'Baru' ? 'NEW' : 'PRE-LOVED'}</Text>
      </View>

      {onToggleWishlist && (
        <Pressable style={styles.wishlistButton} onPress={onToggleWishlist} hitSlop={8}>
          <Text style={styles.wishlistIcon}>{isWishlisted ? '♥' : '♡'}</Text>
        </Pressable>
      )}

      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {product.title}
        </Text>
        <Text style={styles.category}>{product.category}</Text>
        <View style={styles.footerRow}>
          <Text style={styles.price}>{formatRupiah(product.price)}</Text>
          <View style={styles.ratingBadge}>
            <Text style={styles.ratingText}>★ {product.rating?.toFixed(1) ?? '-'}</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    margin: spacing.xs,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  image: {
    width: '100%',
    height: 120,
    backgroundColor: colors.background,
  },
  wishlistButton: {
    position: 'absolute',
    top: spacing.xs,
    right: spacing.xs,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: radius.full,
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeContainer: {
    position: 'absolute',
    top: spacing.xs,
    left: spacing.xs,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: radius.sm,
  },
  badgeUsed: {
    backgroundColor: colors.secondary, // Amber for Pre-Loved
  },
  badgeNew: {
    backgroundColor: colors.primary, // Dark Green for New
  },
  badgeText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  wishlistIcon: {
    color: colors.secondary,
    fontSize: 16,
  },
  info: {
    padding: spacing.sm,
  },
  title: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
    minHeight: 34,
  },
  category: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 2,
    textTransform: 'capitalize',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  price: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.primary,
  },
  ratingBadge: {
    backgroundColor: colors.background,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: radius.sm,
  },
  ratingText: {
    fontSize: 11,
    color: colors.text,
  },
});
