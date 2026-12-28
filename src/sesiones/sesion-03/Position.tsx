import * as React from 'react';
import { Text, View, StyleSheet, Platform, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface PositionProps {}

export const Position = (props: PositionProps) => {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.productCard}>
        <View style={[styles.badge]}>
          <Text style={styles.badgeText}>Nuevo</Text>
        </View>
        <Text style={styles.productTitle}>Tarjeta de producto</Text>
        <Text style={styles.productDescription}>
          El badge sobresale de la esquina con position: 'absolute'.
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    padding: 16,
  },
  productCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  badge: {
    backgroundColor: '#F59E0B',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  badgeText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  productTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  productDescription: {
    fontSize: 14,
    color: '#6B7280',
  },
});
