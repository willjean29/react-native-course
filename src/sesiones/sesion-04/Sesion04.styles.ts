import { Platform, StyleSheet } from 'react-native';
import { palette, radius } from './Sesion04.theme';

const cardShadow = Platform.select({
  android: { elevation: 2 },
  ios: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
});

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: palette.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    gap: 18,
    paddingBottom: 40,
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  hero: {
    alignItems: 'center',
    backgroundColor: palette.ink,
    borderRadius: radius.lg,
    borderCurve: 'continuous',
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between',
    padding: 20,
    ...cardShadow,
  },
  heroText: {
    flex: 1,
    gap: 4,
  },
  heroEyebrow: {
    fontWeight: '800',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  heroTitle: {
    color: palette.surface,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  heroSubtitle: {
    color: palette.heroText,
    lineHeight: 20,
  },
  cartButton: {
    backgroundColor: palette.heroSurface,
    borderColor: palette.heroBorder,
    borderRadius: radius.md,
    borderWidth: 1,
    height: 54,
    margin: 0,
    width: 54,
  },
  cartBadge: {
    backgroundColor: palette.badgeOffer,
    color: palette.onPrimary,
    fontWeight: '800',
    position: 'absolute',
    right: 0,
    top: 0,
  },
  panel: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    gap: 12,
    padding: 16,
  },
  sectionTitle: {
    color: palette.ink,
    fontWeight: '700',
  },
  sectionHelper: {
    color: palette.muted,
    lineHeight: 18,
  },
  searchbar: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: radius.md,
    borderWidth: 1,
    elevation: 0,
  },
  searchInput: {
    color: palette.ink,
    fontSize: 15,
  },
  chipsRow: {
    gap: 8,
    paddingRight: 8,
  },
  chip: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: radius.pill,
  },
  resultsRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'space-between',
  },
  resultsCount: {
    color: palette.ink,
    fontWeight: '700',
  },
  resultsContext: {
    color: palette.muted,
    flexShrink: 1,
    textAlign: 'right',
  },
  buttonRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  divider: {
    backgroundColor: palette.border,
  },
  themeRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between',
  },
  themeInfo: {
    flex: 1,
    gap: 2,
  },
  themeLabel: {
    color: palette.muted,
  },
  themeValue: {
    color: palette.ink,
    fontWeight: '700',
  },
  products: {
    gap: 16,
  },
  card: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    ...cardShadow,
  },
  imageContainer: {
    alignItems: 'center',
    backgroundColor: palette.surfaceMuted,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    height: 168,
    justifyContent: 'center',
    overflow: 'hidden',
    padding: 16,
  },
  productImage: {
    height: '100%',
    width: '100%',
  },
  favoriteButton: {
    height: 40,
    margin: 0,
    position: 'absolute',
    right: 10,
    top: 10,
    width: 40,
    zIndex: 2,
  },
  productBadge: {
    borderRadius: radius.pill,
    left: 12,
    paddingHorizontal: 10,
    paddingVertical: 5,
    position: 'absolute',
    top: 12,
    zIndex: 2,
  },
  productBadgeNew: {
    backgroundColor: palette.badgeNew,
  },
  productBadgeOffer: {
    backgroundColor: palette.badgeOffer,
  },
  productBadgeText: {
    color: palette.onPrimary,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  cardContent: {
    gap: 10,
    padding: 16,
  },
  metaRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'space-between',
  },
  category: {
    fontWeight: '800',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  rating: {
    backgroundColor: palette.ratingSoft,
    borderRadius: radius.pill,
    color: palette.rating,
    fontSize: 12,
    fontWeight: '800',
    overflow: 'hidden',
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  productTitle: {
    color: palette.ink,
    fontWeight: '700',
    lineHeight: 22,
    minHeight: 44,
  },
  productDescription: {
    color: palette.muted,
    lineHeight: 18,
    minHeight: 36,
  },
  cardDivider: {
    backgroundColor: palette.border,
  },
  cardFooter: {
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
  addButtonLabel: {
    fontWeight: '700',
  },
  emptyState: {
    alignItems: 'center',
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: radius.lg,
    borderStyle: 'dashed',
    borderWidth: 1,
    gap: 10,
    padding: 24,
  },
  emptyIcon: {
    fontSize: 28,
  },
  emptyTitle: {
    color: palette.ink,
    fontWeight: '700',
  },
  emptyMessage: {
    color: palette.muted,
    lineHeight: 20,
    textAlign: 'center',
  },
  snackbar: {
    borderRadius: radius.md,
  },
  glyph: {
    includeFontPadding: false,
    textAlign: 'center',
  },
});
