import { View, StyleSheet, ScrollView, Image, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ActivityIndicator,
  Avatar,
  Badge,
  Button,
  Card,
  Checkbox,
  Chip,
  Icon,
  IconButton,
  Snackbar,
  Surface,
  Text,
  TextInput,
} from 'react-native-paper';
import { useState } from 'react';
import { products } from '../sesion-02/domain/product-list';

interface PaperComponentsProps {}

const categoryLabels: Record<string, string> = {
  todos: 'Todos',
  audio: 'Audio',
  laptops: 'Laptops',
  calzado: 'Calzado',
  relojes: 'Relojes',
  hogar: 'Hogar',
  fragancias: 'Fragancias',
};

export const PaperComponents = (props: PaperComponentsProps) => {
  const [text, setText] = useState('');
  const [visible, setVisible] = useState(false);

  const onToggleSnackBar = () => setVisible(!visible);

  const onDismissSnackBar = () => setVisible(false);
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.screen} showsVerticalScrollIndicator={false}>
        <ActivityIndicator animating={true} size="large" />
        <Text variant="displaySmall" style={{ fontWeight: 'bold' }}>
          Display Medium
        </Text>
        <Button
          icon="camera"
          mode="contained"
          onPress={() => console.log('Pressed')}
        >
          Press me
        </Button>
        <Button
          icon="camera"
          mode="contained-tonal"
          style={{ marginVertical: 16 }}
          onPress={() => console.log('Pressed')}
        >
          Press me
        </Button>
        <TextInput
          label="Email"
          mode="outlined"
          placeholder="Ingrese su email"
          value={text}
          onChangeText={text => setText(text)}
          left={<TextInput.Icon icon="email" />}
          right={<TextInput.Icon icon="close" onPress={() => setText('')} />}
        />
        <TextInput
          label="Password"
          mode="outlined"
          placeholder="Ingrese su contraseña"
          value={text}
          onChangeText={text => setText(text)}
          left={<TextInput.Icon icon="lock" />}
          right={<TextInput.Icon icon="eye" onPress={() => setText('')} />}
        />
        <Card>
          <Card.Content>
            <Text variant="titleLarge">Card title</Text>
            <Text variant="bodyMedium">Card content</Text>
          </Card.Content>
          <Card.Cover source={{ uri: 'https://picsum.photos/700' }} />
          <Card.Actions>
            <Button mode="contained">Agregar producto</Button>
          </Card.Actions>
        </Card>
        <Chip
          selected={true}
          onPress={() => console.log('Pressed')}
          showSelectedCheck={false}
        >
          Example Chip
        </Chip>
        <Chip onPress={() => console.log('Pressed')}>Example Chip</Chip>
        <Surface
          elevation={2}
          style={{ padding: 16, marginHorizontal: 16, borderRadius: 8 }}
        >
          <Text>Surface</Text>
        </Surface>
        <Badge size={32}>3</Badge>
        <Button onPress={onToggleSnackBar}>{visible ? 'Hide' : 'Show'}</Button>
        <Snackbar
          visible={visible}
          onDismiss={onDismissSnackBar}
          duration={2000}
          action={{
            label: 'Undo',
            onPress: () => {
              // Do something
            },
          }}
        >
          Hey there! I'm a Snackbar.
        </Snackbar>
        <IconButton
          icon="heart"
          style={{ backgroundColor: '#104bc1', borderRadius: 100 }}
          size={20}
          onPress={() => console.log('Pressed')}
          iconColor="red"
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  screen: {
    marginVertical: 16,
    marginHorizontal: 16,
  },
});
