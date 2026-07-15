import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import Button from '../components/Button';
import { useWishlist } from '../context/WishlistContext';
import { colors, spacing, radius } from '../theme/colors';
import { formatRupiah } from '../utils/currency';

export default function ProductDetailScreen({ route }) {
  const { product } = route.params;
  const { toggleItem, isWishlisted } = useWishlist();
  const wishlisted = isWishlisted(product.id);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Image source={{ uri: product.thumbnail }} style={styles.image} resizeMode="cover" />

      <View style={styles.body}>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.title}>{product.title}</Text>

        <View style={styles.priceRow}>
          <Text style={styles.price}>{formatRupiah(product.price)}</Text>
          <View style={styles.ratingBadge}>
            <Text style={styles.ratingText}>★ {product.rating?.toFixed(1) ?? '-'}</Text>
          </View>
        </View>

        <Text style={styles.sectionLabel}>Deskripsi</Text>
        <Text style={styles.description}>{product.description}</Text>

        <View style={styles.infoGrid}>
          <InfoItem label="Kondisi" value={product.condition === 'Baru' ? 'Baru' : 'Bekas (Pre-Loved)'} />
          <InfoItem label="Stok" value={`${product.stock} unit`} />
          <InfoItem label="Diskon" value={`${product.discountPercentage ?? 0}%`} />
        </View>

        <Button
          label={wishlisted ? 'Hapus dari Wishlist' : 'Tambah ke Wishlist'}
          variant={wishlisted ? 'outline' : 'primary'}
          onPress={() => toggleItem(product)}
          style={styles.wishlistButton}
        />
      </View>
    </ScrollView>
  );
}

function InfoItem({ label, value }) {
  return (
    <View style={styles.infoItem}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingBottom: spacing.xl,
  },
  image: {
    width: '100%',
    height: 260,
    backgroundColor: colors.surface,
  },
  body: {
    padding: spacing.lg,
  },
  category: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.text,
    marginTop: spacing.xs,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  price: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.primary,
  },
  ratingBadge: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.sm,
  },
  ratingText: {
    fontSize: 13,
    color: colors.text,
    fontWeight: '600',
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
    marginTop: spacing.lg,
    marginBottom: spacing.xs,
  },
  description: {
    fontSize: 13,
    color: colors.textMuted,
    lineHeight: 20,
  },
  infoGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
  },
  infoItem: {
    alignItems: 'center',
    flex: 1,
  },
  infoLabel: {
    fontSize: 11,
    color: colors.textMuted,
  },
  infoValue: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.text,
    marginTop: spacing.xs,
  },
  wishlistButton: {
    marginTop: spacing.xl,
  },
});
