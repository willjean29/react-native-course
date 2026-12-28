import * as React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface FlexBoxProps {}

export const FlexBox = (props: FlexBoxProps) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={[styles.item, { backgroundColor: 'red' }]} />
        <View
          style={[
            styles.item,
            { backgroundColor: 'green', alignItems: 'flex-start' },
          ]}
        />
        <View style={[styles.item, { backgroundColor: 'blue' }]} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    backgroundColor: '#F3F4F6',
    flex: 1,

    borderWidth: 1,
    borderColor: '#D1D5DB',
  },
  item: {
    height: 100,
    width: 100,
  },
});
