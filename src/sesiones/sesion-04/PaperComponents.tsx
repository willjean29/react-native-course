import * as React from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Avatar, Button, Card, Text } from 'react-native-paper';

interface PaperComponentsProps {}

export const PaperComponents = (props: PaperComponentsProps) => {
  return (
    <SafeAreaView style={styles.container}>
      <Text variant="displaySmall">Paper Components</Text>
      <Button
        icon="camera"
        mode="contained"
        disabled
        onPress={() => console.log('Pressed')}
      >
        Press me
      </Button>
      <Button
        icon="camera"
        mode="contained"
        onPress={() => console.log('Pressed')}
      >
        Press me
      </Button>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6', padding: 16 },
});
