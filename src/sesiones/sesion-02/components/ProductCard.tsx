import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import type { ProductCardData } from '../domain/prouct-card';

interface ProductCardProps {
  product: ProductCardData;
  onPress: (product: ProductCardData) => void;
}

export function ProductCard({ product, onPress }: ProductCardProps) {
  return (
    <Pressable
      onPress={() => onPress(product)}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <Image
        source={{ uri: product.imageUrl }}
        resizeMode="contain"
        accessibilityLabel={`Imagen de ${product.title}`}
        style={styles.image}
      />
      <View style={styles.content}>
        <Text style={styles.title}>{product.title}</Text>
        <Text style={styles.description}>{product.description}</Text>
        <Text style={styles.price}>${product.price}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
  },
  cardPressed: {
    opacity: 0.75,
  },
  image: {
    width: '100%',
    height: 180,
  },
  content: {
    padding: 16,
  },
  title: {
    color: '#1F2937',
    fontSize: 18,
    fontWeight: '700',
  },
  description: {
    color: '#6B7280',
    fontSize: 14,
    lineHeight: 20,
    marginTop: 6,
  },
  price: {
    color: '#2563EB',
    fontSize: 16,
    fontWeight: '700',
    marginTop: 12,
  },
});
