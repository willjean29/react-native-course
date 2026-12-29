import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, PaperProvider, Text } from 'react-native-paper';
import { createAppTheme, palette, radius } from '../Sesion04.theme';
import { ButtonScreen } from './ButtonScreen';
import { CardScreen } from './CardScreen';
import { ChipBadgeScreen } from './ChipBadgeScreen';
import { ExampleShell, exampleStyles } from './ExampleShell';
import { TextInputScreen } from './TextInputScreen';
import { TextSurfaceScreen } from './TextSurfaceScreen';

type ExampleId = 'menu' | 'card' | 'buttons' | 'chips' | 'inputs' | 'text';

type ExampleOption = {
  id: Exclude<ExampleId, 'menu'>;
  title: string;
  description: string;
  icon: string;
};

const examples: ExampleOption[] = [
  {
    id: 'card',
    title: 'Card + Image',
    description: 'Tarjeta de producto con Image nativa y badge superpuesto.',
    icon: 'card-outline',
  },
  {
    id: 'buttons',
    title: 'Button e IconButton',
    description: 'Modos de Button, estados e IconButton de favorito.',
    icon: 'gesture-tap-button',
  },
  {
    id: 'chips',
    title: 'Chip y Badge',
    description: 'Filtro seleccionable y contador del carrito.',
    icon: 'tag-multiple-outline',
  },
  {
    id: 'inputs',
    title: 'TextInput y Searchbar',
    description: 'Campo con error y búsqueda controlada.',
    icon: 'form-textbox',
  },
  {
    id: 'text',
    title: 'Text, Surface y Divider',
    description: 'Escala tipográfica MD3 y superficies con elevación.',
    icon: 'format-size',
  },
];

function renderExample(selected: ExampleId, onBack: () => void) {
  switch (selected) {
    case 'card':
      return <CardScreen onBack={onBack} />;
    case 'buttons':
      return <ButtonScreen onBack={onBack} />;
    case 'chips':
      return <ChipBadgeScreen onBack={onBack} />;
    case 'inputs':
      return <TextInputScreen onBack={onBack} />;
    case 'text':
      return <TextSurfaceScreen onBack={onBack} />;
    default:
      return null;
  }
}

export function EjemplosMenu() {
  const [selected, setSelected] = useState<ExampleId>('menu');
  const theme = useMemo(() => createAppTheme('blue'), []);

  const handleBack = () => setSelected('menu');

  return (
    <PaperProvider theme={theme}>
      {selected !== 'menu' ? (
        renderExample(selected, handleBack)
      ) : (
        <ExampleShell
          description="Pantallas cortas, una pieza por pantalla, reutilizando el tema de la sesión. Sin navegación ni listas."
          title="Ejemplos puntuales de Paper"
        >
          <View style={styles.list}>
            {examples.map(option => (
              <View key={option.id} style={styles.option}>
                <Button
                  contentStyle={styles.optionContent}
                  icon={option.icon}
                  labelStyle={styles.optionLabel}
                  mode="outlined"
                  onPress={() => setSelected(option.id)}
                  style={styles.optionButton}
                >
                  {option.title}
                </Button>
                <Text style={styles.optionDescription} variant="bodySmall">
                  {option.description}
                </Text>
              </View>
            ))}
          </View>

          <View style={styles.summary}>
            <Text style={styles.summaryTitle} variant="labelLarge">
              Componentes Paper en estos ejemplos
            </Text>
            <Text style={exampleStyles.caption} variant="bodySmall">
              Surface, Text, Button, IconButton, Card, Divider, Chip, Badge,
              TextInput y Searchbar.
            </Text>
          </View>
        </ExampleShell>
      )}
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: 14,
  },
  option: {
    gap: 4,
  },
  optionButton: {
    borderColor: palette.border,
    borderRadius: radius.md,
  },
  optionContent: {
    justifyContent: 'flex-start',
    paddingVertical: 4,
  },
  optionLabel: {
    fontSize: 15,
    textAlign: 'left',
  },
  optionDescription: {
    color: palette.muted,
    paddingHorizontal: 4,
  },
  summary: {
    backgroundColor: palette.surfaceMuted,
    borderRadius: radius.md,
    gap: 4,
    padding: 12,
  },
  summaryTitle: {
    color: palette.ink,
    fontWeight: '700',
  },
});
