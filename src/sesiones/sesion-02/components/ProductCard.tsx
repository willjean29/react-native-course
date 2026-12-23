import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { styles } from './ProductCard.styles';
import type { Product } from '../domain/product';

interface ProductCardProps {
  product: Product;
  onPress: (product: Product) => void;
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
