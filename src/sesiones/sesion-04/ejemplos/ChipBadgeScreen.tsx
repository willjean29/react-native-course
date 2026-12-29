import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Badge, Chip, IconButton, Text } from 'react-native-paper';
import { palette, radius } from '../Sesion04.theme';
import { ExampleShell, exampleStyles } from './ExampleShell';

type ChipBadgeScreenProps = {
  onBack: () => void;
};

const categories = ['Audio', 'Laptops', 'Calzado', 'Relojes'];

export function ChipBadgeScreen({ onBack }: ChipBadgeScreenProps) {
  const [selected, setSelected] = useState('Audio');
  const [cartCount, setCartCount] = useState(0);

  return (
    <ExampleShell
      description="Chip representa una selección o filtro. Badge solo informa un conteo o estado; no es interactivo."
      onBack={onBack}
      title="Chip y Badge"
    >
      <View style={exampleStyles.card}>
        <Text style={styles.sectionTitle} variant="titleMedium">
          Chip de filtro
        </Text>
        <View style={exampleStyles.row}>
          {categories.map(category => (
            <Chip
              key={category}
              mode="outlined"
              onPress={() => setSelected(category)}
              selected={selected === category}
              selectedColor={palette.primary}
              showSelectedCheck={false}
              style={[
                styles.chip,
                selected === category ? styles.chipSelected : null,
              ]}
            >
              {category}
            </Chip>
          ))}
        </View>
        <Text style={exampleStyles.caption} variant="bodySmall">
          Categoría seleccionada: {selected}
        </Text>
      </View>

      <View style={[exampleStyles.card, styles.badgeCard]}>
        <Text style={styles.sectionTitle} variant="titleMedium">
          Badge de conteo
        </Text>
        <View style={styles.badgeRow}>
          <View>
            <IconButton
              accessibilityLabel={`Carrito con ${cartCount} productos`}
              icon="cart"
              iconColor={palette.onPrimary}
              mode="contained"
              onPress={() => setCartCount(count => count + 1)}
              size={24}
              style={styles.cartButton}
            />
            {cartCount > 0 ? (
              <Badge style={styles.cartBadge}>
                {cartCount > 99 ? '99+' : cartCount}
              </Badge>
            ) : null}
          </View>

          <View style={exampleStyles.row}>
            <Badge style={styles.statusBadge}>Nuevo</Badge>
            <Text style={exampleStyles.caption} variant="bodySmall">
              Etiqueta de estado con Badge
            </Text>
          </View>
        </View>
        <Text style={exampleStyles.caption} variant="bodySmall">
          Toca el carrito para sumar productos.
        </Text>
      </View>
    </ExampleShell>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    color: palette.ink,
    fontWeight: '700',
  },
  chip: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: radius.pill,
  },
  chipSelected: {
    backgroundColor: palette.primarySoft,
    borderColor: palette.primary,
  },
  badgeCard: {
    overflow: 'visible',
  },
  badgeRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 20,
  },
  cartButton: {
    backgroundColor: palette.primary,
    borderRadius: radius.md,
    height: 52,
    margin: 0,
    width: 52,
  },
  cartBadge: {
    backgroundColor: palette.badgeOffer,
    color: palette.onPrimary,
    fontWeight: '800',
    position: 'absolute',
    right: -4,
    top: -4,
  },
  statusBadge: {
    backgroundColor: palette.badgeNew,
    borderRadius: radius.pill,
    color: palette.onPrimary,
    fontSize: 11,
    fontWeight: '700',
    paddingHorizontal: 8,
  },
});
