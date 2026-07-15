import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import Button from './Button';
import { colors, spacing } from '../theme/colors';

// Komponen reusable untuk menampilkan status pengambilan data dengan jelas:
// sedang memuat, gagal (dengan tombol coba lagi), atau kosong.
// Dipakai di halaman Katalog dan bisa dipakai lagi di halaman lain yang fetch API.
export default function StatusView({ type, message, onRetry }) {
  if (type === 'loading') {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.message}>Sedang memuat data produk...</Text>
      </View>
    );
  }

  if (type === 'error') {
    return (
      <View style={styles.container}>
        <Text style={styles.icon}>⚠️</Text>
        <Text style={styles.message}>{message || 'Gagal memuat data'}</Text>
        {onRetry && (
          <Button label="Coba Lagi" onPress={onRetry} variant="outline" style={styles.retryButton} />
        )}
      </View>
    );
  }

  if (type === 'empty') {
    return (
      <View style={styles.container}>
        <Text style={styles.icon}>🔍</Text>
        <Text style={styles.message}>{message || 'Belum ada data ditemukan'}</Text>
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xl * 2,
  },
  icon: {
    fontSize: 32,
    marginBottom: spacing.sm,
  },
  message: {
    marginTop: spacing.sm,
    fontSize: 14,
    color: colors.textMuted,
    textAlign: 'center',
  },
  retryButton: {
    marginTop: spacing.md,
    paddingHorizontal: spacing.lg,
  },
});
