import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { ProductCard } from './components/ProductCard';
import type { Product } from './domain/product';
import { products } from './domain/product-list';
import { styles } from './Sesion02.styles';
import { SafeAreaView } from 'react-native-safe-area-context';

export function Sesion02Screen() {
  const [searchText, setSearchText] = useState('');

  const handleProductPress = (product: Product) => {
    console.log(`Producto seleccionado: ${product.title}`);
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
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
          {products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onPress={handleProductPress}
            />
          ))}
        </View>

        {searchText.length > 0 ? (
          <Text style={styles.searchResult}>
            Búsqueda escrita: {searchText}
          </Text>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}
