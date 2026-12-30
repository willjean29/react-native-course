/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import {
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { Sesion02Screen } from './src/sesiones/sesion-02';
import {
  FlexBox,
  Position,
  PositionScreen,
  Sesion03Screen,
} from './src/sesiones/sesion-03';
import {
  EjemplosMenu,
  ExampleShell,
  PaperComponents,
  Sesion04Screen,
  TextSurfaceScreen,
} from './src/sesiones/sesion-04';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      {/* <AppContent /> */}
      {/* <Sesion03Screen /> */}
      {/* <PositionScreen /> */}
      {/* <FlexBox /> */}
      {/* <Position /> */}
      {/* <Sesion04Screen /> */}
      {/* <EjemplosMenu /> */}
      {/* <TextSurfaceScreen onBack={() => console.log('Volver al menú')} /> */}
      <PaperComponents />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <NewAppScreen
        templateFileName="App.tsx"
        safeAreaInsets={safeAreaInsets}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
