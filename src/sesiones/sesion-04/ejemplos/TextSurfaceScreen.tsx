import { StyleSheet, View } from 'react-native';
import { Divider, Surface, Text } from 'react-native-paper';
import { palette, radius } from '../Sesion04.theme';
import { ExampleShell, exampleStyles } from './ExampleShell';

type TextSurfaceScreenProps = {
  onBack: () => void;
};

const variants = [
  { name: 'headlineSmall', text: 'Título de pantalla' },
  { name: 'titleMedium', text: 'Título de tarjeta' },
  { name: 'bodyMedium', text: 'Texto de párrafo con variante bodyMedium.' },
  { name: 'labelLarge', text: 'Etiqueta de acción' },
  { name: 'labelSmall', text: 'TEXTO SECUNDARIO' },
] as const;

export function TextSurfaceScreen({ onBack }: TextSurfaceScreenProps) {
  return (
    <ExampleShell
      description="Text aplica la escala tipográfica MD3 del tema. Surface agrupa contenido con elevación y color del tema."
      onBack={onBack}
      title="Text, Surface y Divider"
    >
      <Surface elevation={1} style={styles.surface}>
        <Text style={styles.sectionTitle} variant="titleMedium">
          Variantes de Text
        </Text>
        <View style={styles.list}>
          {variants.map(item => (
            <View key={item.name} style={styles.item}>
              <Text style={exampleStyles.caption} variant="labelSmall">
                {item.name}
              </Text>
              <Text
                style={item.name === 'labelSmall' ? styles.eyebrow : undefined}
                variant={item.name}
              >
                {item.text}
              </Text>
            </View>
          ))}
        </View>
      </Surface>

      <Divider style={styles.divider} />

      <Surface elevation={0} style={styles.flatSurface}>
        <Text style={styles.sectionTitle} variant="titleMedium">
          Surface sin elevación
        </Text>
        <Text style={exampleStyles.muted} variant="bodySmall">
          Cambia elevation para controlar la sombra y la jerarquía visual.
        </Text>
      </Surface>
    </ExampleShell>
  );
}

const styles = StyleSheet.create({
  surface: {
    backgroundColor: palette.surface,
    borderRadius: radius.lg,
    gap: 12,
    padding: 16,
  },
  flatSurface: {
    backgroundColor: palette.surfaceMuted,
    borderRadius: radius.lg,
    gap: 8,
    padding: 16,
  },
  sectionTitle: {
    color: palette.ink,
    fontWeight: '700',
  },
  list: {
    gap: 14,
  },
  item: {
    gap: 2,
  },
  eyebrow: {
    color: palette.muted,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  divider: {
    backgroundColor: palette.border,
  },
});
