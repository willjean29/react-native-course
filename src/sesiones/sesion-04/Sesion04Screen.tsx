import { useMemo, useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text as SystemText,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Badge,
  Button,
  Card,
  Chip,
  Divider,
  IconButton,
  PaperProvider,
  Searchbar,
  Snackbar,
  Surface,
  Text,
  useTheme,
} from 'react-native-paper';
import { products } from '../sesion-02/domain/product-list';
import { type Product } from '../sesion-02/domain/product';
import { styles } from './Sesion04.styles';
import {
  accentColors,
  createAppTheme,
  palette,
  type AccentId,
} from './Sesion04.theme';

type CategoryId =
  | 'audio'
  | 'laptops'
  | 'calzado'
  | 'relojes'
  | 'hogar'
  | 'fragancias';

type CategoryFilter = CategoryId | 'all';

type ProductBadge = 'Nuevo' | 'Oferta';

type ProductMeta = {
  category: CategoryId;
  rating: number;
  badge?: ProductBadge;
};

type CatalogProduct = Product & ProductMeta;

type GlyphIconProps = {
  glyph: string;
  size: number;
  color: string;
};

type IconRendererProps = {
  size: number;
  color: string;
};

type PaperProductCardProps = {
  product: CatalogProduct;
  isFavorite: boolean;
  onToggleFavorite: (product: CatalogProduct) => void;
  onAddToCart: (product: CatalogProduct) => void;
};

type CatalogDemoProps = {
  accent: AccentId;
  onToggleAccent: () => void;
};

const categoryLabels: Record<CategoryId, string> = {
  audio: 'Audio',
  laptops: 'Laptops',
  calzado: 'Calzado',
  relojes: 'Relojes',
  hogar: 'Hogar',
  fragancias: 'Fragancias',
};

const categoryOrder: CategoryId[] = [
  'audio',
  'laptops',
  'calzado',
  'relojes',
  'hogar',
  'fragancias',
];

const categoryOptions: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'Todos' },
  ...categoryOrder.map(id => ({ id, label: categoryLabels[id] })),
];

const productMeta: Record<number, ProductMeta> = {
  1: { category: 'audio', rating: 4.5, badge: 'Nuevo' },
  2: { category: 'audio', rating: 4.2 },
  3: { category: 'audio', rating: 4.7, badge: 'Oferta' },
  4: { category: 'laptops', rating: 4.8 },
  5: { category: 'calzado', rating: 4.4, badge: 'Oferta' },
  6: { category: 'relojes', rating: 4.9 },
  7: { category: 'hogar', rating: 4.1 },
  8: { category: 'fragancias', rating: 4.6, badge: 'Nuevo' },
};

const catalogProducts: CatalogProduct[] = products.map(product => {
  const meta = productMeta[product.id] ?? { category: 'audio', rating: 4 };

  return { ...product, ...meta };
});

function GlyphIcon({ glyph, size, color }: GlyphIconProps) {
  const glyphStyle = useMemo(
    () =>
      StyleSheet.flatten([
        styles.glyph,
        { color, fontSize: size, lineHeight: size + 2 },
      ]),
    [color, size],
  );

  return <SystemText style={glyphStyle}>{glyph}</SystemText>;
}

const renderSearchIcon = ({ size, color }: IconRendererProps) => (
  <GlyphIcon color={color} glyph="🔍" size={size} />
);

const renderClearIcon = ({ size, color }: IconRendererProps) => (
  <GlyphIcon color={color} glyph="✕" size={size} />
);

const renderCartIcon = ({ size, color }: IconRendererProps) => (
  <GlyphIcon color={color} glyph="🛒" size={size} />
);

const renderHeartOutlineIcon = ({ size, color }: IconRendererProps) => (
  <GlyphIcon color={color} glyph="♡" size={size} />
);

const renderHeartFilledIcon = ({ size, color }: IconRendererProps) => (
  <GlyphIcon color={color} glyph="♥" size={size} />
);

function PaperProductCard({
  product,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
}: PaperProductCardProps) {
  const theme = useTheme();
  const categoryStyle = useMemo(
    () =>
      StyleSheet.flatten([styles.category, { color: theme.colors.primary }]),
    [theme.colors.primary],
  );

  return (
    <Card elevation={2} mode="elevated" style={styles.card}>
      <View style={styles.imageContainer}>
        <Image
          accessibilityLabel={`Imagen de ${product.title}`}
          resizeMode="contain"
          source={{ uri: product.imageUrl }}
          style={styles.productImage}
        />

        {product.badge ? (
          <View
            style={[
              styles.productBadge,
              product.badge === 'Nuevo'
                ? styles.productBadgeNew
                : styles.productBadgeOffer,
            ]}
          >
            <SystemText style={styles.productBadgeText}>
              {product.badge}
            </SystemText>
          </View>
        ) : null}

        <IconButton
          accessibilityLabel={
            isFavorite
              ? `Quitar ${product.title} de favoritos`
              : `Agregar ${product.title} a favoritos`
          }
          accessibilityRole="button"
          accessibilityState={{ selected: isFavorite }}
          containerColor={
            isFavorite ? palette.favoriteSoft : palette.surface
          }
          icon={
            isFavorite ? renderHeartFilledIcon : renderHeartOutlineIcon
          }
          iconColor={isFavorite ? palette.favorite : palette.muted}
          mode="contained"
          onPress={() => onToggleFavorite(product)}
          size={20}
          style={styles.favoriteButton}
        />
      </View>

      <Card.Content style={styles.cardContent}>
        <View style={styles.metaRow}>
          <Text style={categoryStyle} variant="labelSmall">
            {categoryLabels[product.category]}
          </Text>
          <SystemText style={styles.rating}>
            ★ {product.rating.toFixed(1)}
          </SystemText>
        </View>

        <Text
          numberOfLines={2}
          style={styles.productTitle}
          variant="titleMedium"
        >
          {product.title}
        </Text>
        <Text
          numberOfLines={2}
          style={styles.productDescription}
          variant="bodySmall"
        >
          {product.description}
        </Text>

        <Divider style={styles.cardDivider} />

        <View style={styles.cardFooter}>
          <Text style={styles.price} variant="titleLarge">
            ${product.price.toFixed(2)}
          </Text>
          <Button
            labelStyle={styles.addButtonLabel}
            mode="contained"
            onPress={() => onAddToCart(product)}
            style={styles.addButton}
          >
            Agregar
          </Button>
        </View>
      </Card.Content>
    </Card>
  );
}

function CatalogDemo({ accent, onToggleAccent }: CatalogDemoProps) {
  const theme = useTheme();
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>('all');
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);
  const [cartCount, setCartCount] = useState(0);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const eyebrowStyle = useMemo(
    () =>
      StyleSheet.flatten([
        styles.heroEyebrow,
        { color: accentColors[accent].heroAccent },
      ]),
    [accent],
  );

  const chipSelectedStyle = useMemo(
    () =>
      StyleSheet.flatten([
        styles.chip,
        {
          backgroundColor: theme.colors.primaryContainer,
          borderColor: theme.colors.primary,
        },
      ]),
    [theme.colors.primary, theme.colors.primaryContainer],
  );

  const normalizedSearch = searchText.trim().toLowerCase();
  const filteredProducts = catalogProducts.filter(product => {
    const matchesSearch =
      normalizedSearch.length === 0 ||
      product.title.toLowerCase().includes(normalizedSearch);
    const matchesCategory =
      selectedCategory === 'all' || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const activeCategoryLabel =
    selectedCategory === 'all'
      ? 'Todas las categorías'
      : categoryLabels[selectedCategory];
  const contextLabel =
    normalizedSearch.length > 0
      ? `${activeCategoryLabel} · “${searchText.trim()}”`
      : activeCategoryLabel;
  const accentButtonLabel =
    accent === 'blue' ? 'Usar acento teal' : 'Usar acento azul';

  const showMessage = (message: string) => {
    setSnackbarMessage(message);
    setSnackbarVisible(true);
  };

  const handleToggleFavorite = (product: CatalogProduct) => {
    setFavoriteIds(current =>
      current.includes(product.id)
        ? current.filter(id => id !== product.id)
        : [...current, product.id],
    );
  };

  const handleAddToCart = (product: CatalogProduct) => {
    setCartCount(current => current + 1);
    showMessage(`${product.title} agregado al carrito`);
  };

  const handleResetFilters = () => {
    setSearchText('');
    setSelectedCategory('all');
  };

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        style={styles.scroll}
      >
        <Surface elevation={0} style={styles.hero}>
          <View style={styles.heroText}>
            <Text style={eyebrowStyle} variant="labelMedium">
              Sesión 4 · React Native Paper
            </Text>
            <Text style={styles.heroTitle} variant="headlineMedium">
              Catálogo
            </Text>
            <Text style={styles.heroSubtitle} variant="bodyMedium">
              Searchbar, Chip, Card, Button, Badge y tema compartido.
            </Text>
          </View>

          <View>
            <IconButton
              accessibilityLabel={`Carrito con ${cartCount} productos`}
              accessibilityRole="button"
              icon={renderCartIcon}
              iconColor={palette.onPrimary}
              mode="contained"
              onPress={() =>
                showMessage(
                  cartCount === 0
                    ? 'El carrito está vacío'
                    : `Carrito con ${cartCount} productos`,
                )
              }
              size={24}
              style={styles.cartButton}
            />
            {cartCount > 0 ? (
              <Badge style={styles.cartBadge}>
                {cartCount > 99 ? '99+' : cartCount}
              </Badge>
            ) : null}
          </View>
        </Surface>

        <Surface elevation={0} style={styles.panel}>
          <Searchbar
            clearAccessibilityLabel="Limpiar búsqueda"
            clearIcon={renderClearIcon}
            icon={renderSearchIcon}
            inputStyle={styles.searchInput}
            onChangeText={setSearchText}
            onClearIconPress={() => setSearchText('')}
            placeholder="Buscar productos"
            placeholderTextColor={palette.subtle}
            searchAccessibilityLabel="Buscar productos"
            style={styles.searchbar}
            value={searchText}
          />

          <ScrollView
            contentContainerStyle={styles.chipsRow}
            horizontal
            keyboardShouldPersistTaps="handled"
            showsHorizontalScrollIndicator={false}
          >
            {categoryOptions.map(option => {
              const active = option.id === selectedCategory;

              return (
                <Chip
                  key={option.id}
                  mode="outlined"
                  onPress={() => setSelectedCategory(option.id)}
                  selected={active}
                  selectedColor={theme.colors.primary}
                  showSelectedCheck={false}
                  style={active ? chipSelectedStyle : styles.chip}
                >
                  {option.label}
                </Chip>
              );
            })}
          </ScrollView>

          <View style={styles.resultsRow}>
            <Text style={styles.resultsCount} variant="labelLarge">
              Mostrando {filteredProducts.length} de {catalogProducts.length}
            </Text>
            <Text
              numberOfLines={1}
              style={styles.resultsContext}
              variant="bodySmall"
            >
              {contextLabel}
            </Text>
          </View>
        </Surface>

        <Surface elevation={0} style={styles.panel}>
          <Text style={styles.sectionTitle} variant="titleMedium">
            Botones y tema
          </Text>
          <Text style={styles.sectionHelper} variant="bodySmall">
            useTheme() expone el tema actual. Cambia el acento y observa cómo se
            actualizan los componentes Paper.
          </Text>

          <View style={styles.buttonRow}>
            <Button
              mode="contained"
              onPress={() => showMessage('Botón contained presionado')}
            >
              Contained
            </Button>
            <Button
              mode="outlined"
              onPress={() => showMessage('Botón outlined presionado')}
            >
              Outlined
            </Button>
            <Button
              mode="text"
              onPress={() => showMessage('Botón text presionado')}
            >
              Text
            </Button>
          </View>

          <Divider style={styles.divider} />

          <View style={styles.themeRow}>
            <View style={styles.themeInfo}>
              <Text style={styles.themeLabel} variant="labelMedium">
                Color primario
              </Text>
              <Text style={styles.themeValue} variant="titleMedium">
                {theme.colors.primary}
              </Text>
            </View>
            <Button mode="contained-tonal" onPress={onToggleAccent}>
              {accentButtonLabel}
            </Button>
          </View>
        </Surface>

        {filteredProducts.length === 0 ? (
          <View style={styles.emptyState}>
            <SystemText style={styles.emptyIcon}>🔍</SystemText>
            <Text style={styles.emptyTitle} variant="titleMedium">
              Sin resultados
            </Text>
            <Text style={styles.emptyMessage} variant="bodySmall">
              No encontramos productos que coincidan con tu búsqueda o
              categoría.
            </Text>
            <Button mode="outlined" onPress={handleResetFilters}>
              Limpiar filtros
            </Button>
          </View>
        ) : (
          <View style={styles.products}>
            {filteredProducts.map(product => (
              <PaperProductCard
                key={product.id}
                isFavorite={favoriteIds.includes(product.id)}
                onAddToCart={handleAddToCart}
                onToggleFavorite={handleToggleFavorite}
                product={product}
              />
            ))}
          </View>
        )}
      </ScrollView>

      <Snackbar
        action={{
          label: 'OK',
          onPress: () => setSnackbarVisible(false),
        }}
        duration={2500}
        onDismiss={() => setSnackbarVisible(false)}
        style={styles.snackbar}
        visible={snackbarVisible}
      >
        {snackbarMessage}
      </Snackbar>
    </SafeAreaView>
  );
}

export function Sesion04Screen() {
  const [accent, setAccent] = useState<AccentId>('blue');
  const theme = useMemo(() => createAppTheme(accent), [accent]);

  const handleToggleAccent = () => {
    setAccent(current => (current === 'blue' ? 'teal' : 'blue'));
  };

  return (
    <PaperProvider theme={theme}>
      <CatalogDemo accent={accent} onToggleAccent={handleToggleAccent} />
    </PaperProvider>
  );
}
