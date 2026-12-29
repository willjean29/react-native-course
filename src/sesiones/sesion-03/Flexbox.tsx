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
            { backgroundColor: 'green', alignSelf: 'flex-end' },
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
    backgroundColor: 'yellow',
    flex: 1,

    borderWidth: 1,
    borderColor: '#D1D5DB',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  item: {
    height: 100,
    width: 100,
  },
});
