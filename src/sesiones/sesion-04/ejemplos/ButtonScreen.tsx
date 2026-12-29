import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, IconButton, Text } from 'react-native-paper';
import { palette, radius } from '../Sesion04.theme';
import { ExampleShell, exampleStyles } from './ExampleShell';

type ButtonScreenProps = {
  onBack: () => void;
};

export function ButtonScreen({ onBack }: ButtonScreenProps) {
  const [loading, setLoading] = useState(false);
  const [favorite, setFavorite] = useState(false);
  const [lastAction, setLastAction] = useState('Sin acciones todavía');

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setLastAction('Guardado con éxito');
    }, 1200);
  };

  return (
    <ExampleShell
      description="Button cambia de jerarquía con mode y aporta icon, loading y disabled. IconButton es una acción con solo ícono."
      onBack={onBack}
      title="Button e IconButton"
    >
      <View style={exampleStyles.card}>
        <Text style={styles.sectionTitle} variant="titleMedium">
          Jerarquía
        </Text>
        <View style={exampleStyles.row}>
          <Button icon="cart" mode="contained" onPress={() => {}}>
            Contained
          </Button>
          <Button
            icon="heart-outline"
            mode="outlined"
            onPress={() => setLastAction('Botón outlined')}
          >
            Outlined
          </Button>
          <Button mode="text" onPress={() => setLastAction('Botón text')}>
            Text
          </Button>
          <Button
            disabled
            mode="contained"
            onPress={() => setLastAction('No debería ejecutarse')}
          >
            Disabled
          </Button>
        </View>

        <View style={exampleStyles.row}>
          <Button
            icon="cart"
            loading={loading}
            mode="contained"
            onPress={handleSave}
          >
            {loading ? 'Guardando…' : 'Guardar'}
          </Button>
          <Button
            mode="contained-tonal"
            onPress={() => setLoading(false)}
          >
            Cancelar carga
          </Button>
        </View>
      </View>

      <View style={exampleStyles.card}>
        <Text style={styles.sectionTitle} variant="titleMedium">
          IconButton
        </Text>
        <View style={styles.iconRow}>
          <IconButton
            accessibilityLabel="Agregar a favoritos"
            icon={favorite ? 'heart' : 'heart-outline'}
            iconColor={favorite ? palette.favorite : palette.muted}
            onPress={() => {
              const next = !favorite;
              setFavorite(next);
              setLastAction(
                next ? 'Agregado a favoritos' : 'Quitado de favoritos',
              );
            }}
            selected={favorite}
            size={24}
            style={[
              styles.iconButton,
              favorite ? styles.iconButtonActive : null,
            ]}
          />
          <IconButton
            accessibilityLabel="Eliminar"
            icon="delete-outline"
            iconColor={palette.error}
            mode="contained"
            onPress={() => setLastAction('Elemento eliminado')}
            size={24}
            style={styles.iconButton}
          />
          <Text style={exampleStyles.caption} variant="bodySmall">
            {favorite ? 'Favorito activo' : 'Sin favorito'}
          </Text>
        </View>
      </View>

      <Text style={exampleStyles.caption} variant="labelLarge">
        Última acción: {lastAction}
      </Text>
    </ExampleShell>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    color: palette.ink,
    fontWeight: '700',
  },
  iconRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  iconButton: {
    backgroundColor: palette.surfaceMuted,
    borderRadius: radius.md,
    margin: 0,
  },
  iconButtonActive: {
    backgroundColor: palette.favoriteSoft,
  },
});
