import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import WishlistScreen from '../screens/WishlistScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import { colors } from '../theme/colors';

const headerOptions = {
  headerStyle: { backgroundColor: colors.surface },
  headerTintColor: colors.text,
  headerTitleStyle: { fontWeight: '700' },
};

// Setiap tab yang butuh berpindah ke Detail Produk punya stack-nya sendiri.
// Ini pola standar React Navigation supaya bottom tab tetap terlihat
// sementara halaman detail tetap bisa punya tombol back di header.

const HomeStackNav = createNativeStackNavigator();
export function HomeStack() {
  return (
    <HomeStackNav.Navigator screenOptions={headerOptions}>
      <HomeStackNav.Screen name="HomeMain" component={HomeScreen} options={{ headerShown: false }} />
      <HomeStackNav.Screen
        name="ProductDetail"
        component={ProductDetailScreen}
        options={{ title: 'Detail Produk' }}
      />
    </HomeStackNav.Navigator>
  );
}

const WishlistStackNav = createNativeStackNavigator();
export function WishlistStack() {
  return (
    <WishlistStackNav.Navigator screenOptions={headerOptions}>
      <WishlistStackNav.Screen
        name="WishlistMain"
        component={WishlistScreen}
        options={{ headerShown: false }}
      />
      <WishlistStackNav.Screen
        name="ProductDetail"
        component={ProductDetailScreen}
        options={{ title: 'Detail Produk' }}
      />
    </WishlistStackNav.Navigator>
  );
}
