import { Image, StyleSheet, View } from 'react-native';
import {
  Button,
  Card,
  Divider,
  Text,
} from 'react-native-paper';
import { products } from '../../sesion-02/domain/product-list';
import { palette, radius } from '../Sesion04.theme';
import { ExampleShell, exampleStyles } from './ExampleShell';

type CardScreenProps = {
  onBack: () => void;
};

const product = products[0];

export function CardScreen({ onBack }: CardScreenProps) {
  return (
    <ExampleShell
      description="Card como superficie y Image nativa para la foto. El badge usa position: absolute y zIndex."
      onBack={onBack}
      title="Card + Image"
    >
      <Card elevation={2} mode="elevated" style={styles.card}>
        <View style={styles.imageContainer}>
          <Image
            accessibilityLabel={`Imagen de ${product.title}`}
            resizeMode="contain"
            source={{ uri: product.imageUrl }}
            style={styles.image}
          />
          <View style={styles.badge}>
            <Text style={styles.badgeText} variant="labelSmall">
              Nuevo
            </Text>
          </View>
        </View>

        <Card.Content style={styles.content}>
          <Text style={exampleStyles.caption} variant="labelSmall">
            AUDIO
          </Text>
          <Text style={styles.title} variant="titleMedium">
            {product.title}
          </Text>
          <Text style={exampleStyles.muted} variant="bodySmall">
            {product.description}
          </Text>

          <Divider style={styles.divider} />

          <View style={styles.footer}>
            <Text style={styles.price} variant="titleLarge">
              ${product.price.toFixed(2)}
            </Text>
            <Button
              icon="cart"
              mode="contained"
              onPress={() => {}}
              style={styles.addButton}
            >
              Agregar
            </Button>
          </View>
        </Card.Content>
      </Card>

      <Card mode="outlined" style={[styles.card, styles.outlinedCard]}>
        <Card.Title
          subtitle="Variante outlined con Card.Title"
          title="Card simple"
        />
        <Card.Content>
          <Text style={exampleStyles.muted} variant="bodySmall">
            Usa Card.Title cuando no necesitas imagen ni acciones.
          </Text>
        </Card.Content>
      </Card>
    </ExampleShell>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: palette.surface,
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  outlinedCard: {
    borderColor: palette.border,
  },
  imageContainer: {
    alignItems: 'center',
    backgroundColor: palette.surfaceMuted,
    height: 180,
    justifyContent: 'center',
    padding: 16,
  },
  image: {
    height: '100%',
    width: '100%',
  },
  badge: {
    backgroundColor: palette.badgeNew,
    borderRadius: radius.pill,
    left: 12,
    paddingHorizontal: 10,
    paddingVertical: 5,
    position: 'absolute',
    top: 12,
    zIndex: 2,
  },
  badgeText: {
    color: palette.onPrimary,
    fontWeight: '800',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  content: {
    gap: 8,
    paddingBottom: 16,
  },
  title: {
    color: palette.ink,
    fontWeight: '700',
  },
  divider: {
    backgroundColor: palette.border,
    marginVertical: 4,
  },
  footer: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'space-between',
  },
  price: {
    color: palette.ink,
    fontWeight: '800',
  },
  addButton: {
    borderRadius: radius.sm,
  },
});
