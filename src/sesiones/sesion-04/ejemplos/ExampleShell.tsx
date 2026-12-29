import { type ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Text } from 'react-native-paper';
import { palette, radius } from '../Sesion04.theme';

type ExampleShellProps = {
  title: string;
  description: string;
  onBack?: () => void;
  children: ReactNode;
};

export function ExampleShell({
  title,
  description,
  onBack,
  children,
}: ExampleShellProps) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        style={styles.scroll}
      >
        {onBack ? (
          <Button
            compact
            icon="arrow-left"
            mode="text"
            onPress={onBack}
            style={styles.backButton}
          >
            Volver al menú
          </Button>
        ) : null}

        <View style={styles.header}>
          <Text style={styles.title} variant="headlineSmall">
            {title}
          </Text>
          <Text style={styles.description} variant="bodyMedium">
            {description}
          </Text>
        </View>

        <View style={styles.body}>{children}</View>
      </ScrollView>
    </SafeAreaView>
  );
}

export const exampleStyles = StyleSheet.create({
  card: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    gap: 12,
    padding: 16,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  muted: {
    color: palette.muted,
    lineHeight: 20,
  },
  caption: {
    color: palette.muted,
  },
});

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: palette.background,
    flex: 1,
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
  backButton: {
    alignSelf: 'flex-start',
    margin: 0,
  },
  header: {
    gap: 6,
  },
  title: {
    color: palette.ink,
    fontWeight: '800',
  },
  description: {
    color: palette.muted,
    lineHeight: 21,
  },
  body: {
    gap: 16,
  },
});
