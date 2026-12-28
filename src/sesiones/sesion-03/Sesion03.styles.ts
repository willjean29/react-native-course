import { Platform, StyleSheet } from 'react-native';

const palette = {
  background: '#F3F4F6',
  surface: '#FFFFFF',
  ink: '#111827',
  muted: '#4B5563',
  blue: '#2563EB',
  teal: '#0D9488',
  amber: '#D97706',
  border: '#D1D5DB',
};

const cardElevation = Platform.select({
  android: { elevation: 2 },
  ios: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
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
    gap: 20,
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  header: {
    gap: 6,
  },
  title: {
    color: palette.ink,
    fontSize: 28,
    fontWeight: '800',
  },
  subtitle: {
    color: palette.muted,
    fontSize: 15,
    lineHeight: 22,
  },
  toggle: {
    flexDirection: 'row',
    gap: 10,
  },
  toggleButton: {
    alignItems: 'center',
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: 12,
    borderWidth: 1,
    flex: 1,
    paddingVertical: 12,
    ...cardElevation,
  },
  toggleButtonActive: {
    backgroundColor: palette.blue,
    borderColor: palette.blue,
  },
  pressed: {
    opacity: 0.75,
  },
  toggleLabel: {
    color: palette.ink,
    fontSize: 15,
    fontWeight: '600',
  },
  toggleLabelActive: {
    color: '#FFFFFF',
  },
  section: {
    backgroundColor: palette.surface,
    borderRadius: 16,
    gap: 12,
    padding: 16,
    ...cardElevation,
  },
  sectionTitle: {
    color: palette.ink,
    fontSize: 17,
    fontWeight: '700',
  },
  helper: {
    color: palette.muted,
    fontSize: 13,
    lineHeight: 19,
  },
  canvas: {
    gap: 8,
    height: 160,
  },
  box: {
    alignItems: 'center',
    borderRadius: 10,
    flex: 1,
    justifyContent: 'center',
  },
  boxPrimary: {
    backgroundColor: palette.blue,
  },
  boxSecondary: {
    backgroundColor: palette.teal,
  },
  boxAccent: {
    backgroundColor: palette.amber,
  },
  boxText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  alignDemo: {
    alignItems: 'flex-end',
    borderColor: palette.border,
    borderRadius: 10,
    borderWidth: 1,
    flexDirection: 'row',
    height: 80,
    justifyContent: 'space-between',
    paddingHorizontal: 8,
  },
  alignBox: {
    borderRadius: 6,
    width: 32,
  },
  alignStart: {
    backgroundColor: palette.blue,
    height: 36,
  },
  alignCenter: {
    backgroundColor: palette.teal,
    height: 56,
  },
  alignEnd: {
    backgroundColor: palette.amber,
    height: 72,
  },
  previewCard: {
    backgroundColor: palette.background,
    borderColor: palette.border,
    borderRadius: 12,
    borderWidth: 1,
    gap: 12,
    padding: 14,
  },
  previewCardWide: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  previewBadge: {
    alignSelf: 'flex-start',
    backgroundColor: palette.blue,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  previewBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  previewBody: {
    flex: 1,
    gap: 4,
  },
  previewTitle: {
    color: palette.ink,
    fontSize: 16,
    fontWeight: '700',
  },
  previewDescription: {
    color: palette.muted,
    fontSize: 13,
    lineHeight: 19,
  },
});
