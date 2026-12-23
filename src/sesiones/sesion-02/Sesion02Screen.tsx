import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { ProductCard } from './components/ProductCard';
import type { ProductCardData } from './domain/prouct-card';
import { SafeAreaView } from 'react-native-safe-area-context';

const PRODUCTS: ProductCardData[] = [
  {
    id: 1,
    title: 'Auriculares inalámbricos',
    description: 'Sonido de demostración para el catálogo.',
    price: 79,
    imageUrl:
      'https://cdn.dummyjson.com/product-images/mobile-accessories/beats-flex-wireless-earphones/1.webp',
  },
  {
    id: 2,
    title: 'Monitor portátil',
    description: 'Producto de ejemplo con una imagen remota.',
    price: 249,
    imageUrl:
      'https://cdn.dummyjson.com/product-images/mobile-accessories/amazon-echo-plus/1.webp',
  },
];

export function Sesion02Screen() {
  const [searchText, setSearchText] = useState('');

  const handleProductPress = (product: ProductCardData) => {
    console.log(`Producto seleccionado: ${product.title}`);
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.contentContainer}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Catálogo</Text>
        <TextInput
          value={searchText}
          onChangeText={setSearchText}
          placeholder="Buscar productos"
          placeholderTextColor="#9CA3AF"
          autoCapitalize="none"
          accessibilityLabel="Buscar productos"
          style={styles.searchInput}
        />
      </View>

      <View>
        {PRODUCTS.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onPress={handleProductPress}
          />
        ))}
      </View>

      {searchText.length > 0 ? (
        <Text style={styles.searchResult}>Búsqueda escrita: {searchText}</Text>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    color: '#111827',
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 16,
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderColor: '#D1D5DB',
    borderRadius: 12,
    borderWidth: 1,
    color: '#111827',
    fontSize: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchResult: {
    color: '#4B5563',
    marginBottom: 16,
  },
});
