import React from 'react';
import { Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { HomeStack, WishlistStack } from './HomeStack';
import ProfileScreen from '../screens/ProfileScreen';
import { useWishlist } from '../context/WishlistContext';
import { colors } from '../theme/colors';

const Tab = createBottomTabNavigator();

const ICONS = {
  Home: '🏠',
  Wishlist: '♡',
  Profil: '👤',
};

export default function MainTabs() {
  const { count } = useWishlist();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarIcon: () => <Text style={{ fontSize: 18 }}>{ICONS[route.name]}</Text>,
      })}
    >
      <Tab.Screen name="Home" component={HomeStack} options={{ title: 'Beranda' }} />
      <Tab.Screen
        name="Wishlist"
        component={WishlistStack}
        options={{
          title: 'Wishlist',
          tabBarBadge: count > 0 ? count : undefined,
        }}
      />
      <Tab.Screen name="Profil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
