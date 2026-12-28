import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './Position.styles';

const rules = [
  'En React Native position es relative por defecto; no existe static.',
  'Un hijo absolute sale del flujo y se ancla al ancestro más cercano. El padre necesita height o flex: 1 para no colapsar.',
  'Si declaras top y bottom a la vez, top gana; lo mismo ocurre con left sobre right.',
  'zIndex ordena elementos hermanos. En Android, elevation también influye en la sombra y el orden visual.',
  'Usa position: absolute para badges, overlays y botones flotantes; no para estructurar el layout principal.',
];

export function PositionScreen() {
  const [showOverlay, setShowOverlay] = useState(false);

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Position: relative y absolute</Text>
          <Text style={styles.subtitle}>
            Cómo se posicionan y apilan los elementos en React Native.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            1. relative: se desplaza sin salir del flujo
          </Text>
          <View style={styles.canvasRelative}>
            <View style={[styles.flowBox, styles.flowBoxPrimary]}>
              <Text style={styles.boxLabel}>A</Text>
            </View>
            <View
              style={[
                styles.flowBox,
                styles.flowBoxSecondary,
                styles.offsetBox,
              ]}
            >
              <Text style={styles.boxLabel}>B</Text>
            </View>
            <View style={[styles.flowBox, styles.flowBoxAccent]}>
              <Text style={styles.boxLabel}>C</Text>
            </View>
          </View>
          <Text style={styles.helper}>
            El bloque B usa position: 'relative' con top y left. Se mueve
            visualmente, pero su espacio original sigue reservado entre A y C.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            2. absolute: se ancla al contenedor padre
          </Text>
          <View style={styles.canvasAbsolute}>
            <View style={[styles.anchor, styles.anchorTopLeft]}>
              <Text style={styles.anchorText}>top + left</Text>
            </View>
            <View style={[styles.anchor, styles.anchorTopRight]}>
              <Text style={styles.anchorText}>top + right</Text>
            </View>
            <View style={[styles.anchor, styles.anchorBottomLeft]}>
              <Text style={styles.anchorText}>bottom + left</Text>
            </View>
            <View style={[styles.anchor, styles.anchorBottomRight]}>
              <Text style={styles.anchorText}>bottom + right</Text>
            </View>
            <Text style={styles.centerText}>
              El padre no declara position: es relative por defecto
            </Text>
          </View>
          <Text style={styles.helper}>
            Los cuatro hijos usan position: 'absolute' y se anclan a las
            esquinas del padre porque este tiene height definido. Sin altura, el
            contenedor no crecería para contenerlos.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            3. Casos prácticos: badge, botón flotante y overlay
          </Text>
          <View style={styles.practiceCanvas}>
            <View style={styles.productCard}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>Nuevo</Text>
              </View>
              <Text style={styles.productTitle}>Tarjeta de producto</Text>
              <Text style={styles.productDescription}>
                El badge sobresale de la esquina con position: 'absolute'.
              </Text>
            </View>

            <Pressable
              accessibilityLabel="Mostrar u ocultar overlay"
              accessibilityRole="button"
              onPress={() => setShowOverlay(previous => !previous)}
              style={({ pressed }) => [
                styles.floatingButton,
                pressed && styles.floatingButtonPressed,
              ]}
            >
              <Text style={styles.floatingButtonText}>+</Text>
            </Pressable>

            {showOverlay && (
              <View style={[StyleSheet.absoluteFill, styles.overlay]}>
                <View style={styles.overlayBody}>
                  <Text style={styles.overlayText}>
                    Overlay con position: 'absolute'
                  </Text>
                  <Text style={styles.overlayHint}>
                    zIndex 10 lo dibuja por encima del botón y la tarjeta
                  </Text>
                </View>
              </View>
            )}
          </View>

          <Pressable
            accessibilityRole="button"
            onPress={() => setShowOverlay(previous => !previous)}
            style={({ pressed }) => [
              styles.toggleButton,
              showOverlay && styles.toggleButtonActive,
              pressed && styles.toggleButtonPressed,
            ]}
          >
            <Text style={styles.toggleButtonText}>
              {showOverlay ? 'Ocultar overlay' : 'Mostrar overlay'}
            </Text>
          </Pressable>

          <Text style={styles.helper}>
            El botón + usa bottom y right; el overlay cubre todo el contenedor
            con StyleSheet.absoluteFill (top, right, bottom y left en 0).
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            4. Apilamiento y reglas prácticas
          </Text>
          <View style={styles.stackCanvas}>
            <View style={styles.stackBack}>
              <Text style={styles.boxLabel}>zIndex 1</Text>
            </View>
            <View style={styles.stackFront}>
              <Text style={styles.boxLabel}>zIndex 2</Text>
            </View>
          </View>
          <View style={styles.rules}>
            {rules.map(rule => (
              <Text key={rule} style={styles.rule}>
                • {rule}
              </Text>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
