import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './Sesion03.styles';

type Direction = 'column' | 'row';

export function Sesion03Screen() {
  const [direction, setDirection] = useState<Direction>('column');
  const { width } = useWindowDimensions();
  const isWide = width >= 420;

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>StyleSheet y Flexbox</Text>
          <Text style={styles.subtitle}>
            Composición de estilos, dirección y tamaños adaptativos.
          </Text>
        </View>

        <View style={styles.toggle}>
          {(['column', 'row'] as const).map(option => {
            const active = direction === option;

            return (
              <Pressable
                key={option}
                onPress={() => setDirection(option)}
                style={({ pressed }) => [
                  styles.toggleButton,
                  active && styles.toggleButtonActive,
                  pressed && styles.pressed,
                ]}
              >
                <Text
                  style={[
                    styles.toggleLabel,
                    active && styles.toggleLabelActive,
                  ]}
                >
                  {option === 'column' ? 'Columna' : 'Fila'}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            1. Contenedor con flexDirection
          </Text>
          <Text style={styles.helper}>
            Los bloques usan flex: 1 para repartir el espacio disponible.
          </Text>
          <View style={[styles.canvas, { flexDirection: direction }]}>
            <View style={[styles.box, styles.boxPrimary]}>
              <Text style={styles.boxText}>A</Text>
            </View>
            <View style={[styles.box, styles.boxSecondary]}>
              <Text style={styles.boxText}>B</Text>
            </View>
            <View style={[styles.box, styles.boxAccent]}>
              <Text style={styles.boxText}>C</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>2. Alineación y espaciado</Text>
          <View style={styles.alignDemo}>
            <View style={[styles.alignBox, styles.alignStart]} />
            <View style={[styles.alignBox, styles.alignCenter]} />
            <View style={[styles.alignBox, styles.alignEnd]} />
          </View>
          <Text style={styles.helper}>
            justifyContent distribuye en el eje principal; alignItems, en el eje
            cruzado.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            3. Ancho disponible: {Math.round(width)} dp
          </Text>
          <View
            style={[styles.previewCard, isWide && styles.previewCardWide]}
          >
            <View style={styles.previewBadge}>
              <Text style={styles.previewBadgeText}>
                {isWide ? 'Fila' : 'Columna'}
              </Text>
            </View>
            <View style={styles.previewBody}>
              <Text style={styles.previewTitle}>Tarjeta adaptable</Text>
              <Text style={styles.previewDescription}>
                Usa useWindowDimensions para cambiar de layout sin librerías
                externas.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
