import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Searchbar, Text, TextInput } from 'react-native-paper';
import { products } from '../../sesion-02/domain/product-list';
import { palette, radius } from '../Sesion04.theme';
import { ExampleShell, exampleStyles } from './ExampleShell';

type TextInputScreenProps = {
  onBack: () => void;
};

export function TextInputScreen({ onBack }: TextInputScreenProps) {
  const [email, setEmail] = useState('');
  const [search, setSearch] = useState('');

  const emailError = email.length > 0 && !email.includes('@');
  const query = search.trim().toLowerCase();
  const matches = products.filter(product =>
    product.title.toLowerCase().includes(query),
  );

  return (
    <ExampleShell
      description="TextInput para formularios con label, error e ícono. Searchbar para búsqueda con estado controlado."
      onBack={onBack}
      title="TextInput y Searchbar"
    >
      <View style={exampleStyles.card}>
        <Text style={styles.sectionTitle} variant="titleMedium">
          TextInput outlined
        </Text>
        <TextInput
          autoCapitalize="none"
          error={emailError}
          keyboardType="email-address"
          label="Correo electrónico"
          left={<TextInput.Icon icon="email-outline" />}
          mode="outlined"
          onChangeText={setEmail}
          outlineColor={palette.border}
          outlineStyle={styles.inputOutline}
          placeholder="nombre@correo.com"
          value={email}
        />
        <Text
          style={emailError ? styles.errorText : exampleStyles.caption}
          variant="bodySmall"
        >
          {emailError
            ? 'Escribe un correo que incluya @'
            : 'El borde y el mensaje cambian con la prop error.'}
        </Text>
      </View>

      <View style={exampleStyles.card}>
        <Text style={styles.sectionTitle} variant="titleMedium">
          Searchbar
        </Text>
        <Searchbar
          clearAccessibilityLabel="Limpiar búsqueda"
          icon="magnify"
          onChangeText={setSearch}
          onClearIconPress={() => setSearch('')}
          placeholder="Buscar productos"
          placeholderTextColor={palette.subtle}
          searchAccessibilityLabel="Buscar productos"
          style={styles.searchbar}
          value={search}
        />
        <Text style={exampleStyles.caption} variant="bodySmall">
          {query.length === 0
            ? `${products.length} productos disponibles`
            : `${matches.length} coincidencias para “${search.trim()}”`}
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
  inputOutline: {
    borderRadius: radius.md,
  },
  errorText: {
    color: palette.error,
  },
  searchbar: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: radius.md,
    borderWidth: 1,
    elevation: 0,
  },
});
