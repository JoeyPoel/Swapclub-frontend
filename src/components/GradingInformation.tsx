import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';

type Entry = {
  label: string;
  value: string | number;
};

type Props = {
  entries: Entry[][];
  containerStyle?: ViewStyle;
};

export default function GradingInformation({ entries = [], containerStyle }: Props) {
  // entries is een array van rijen, elke rij is een array van 2 items (left & right column)
  return (
    <View style={[styles.container, containerStyle]}>
      {entries.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((entry, colIndex) => (
            <View
              key={colIndex}
              style={colIndex === 0 ? styles.colLeft : styles.colRight}
            >
              <Text style={styles.label}>{entry.label}</Text>
              <Text style={styles.value}>{String(entry.value)}</Text>
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 14,
    borderRadius: 8,
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  colLeft: {
    width: '48%',
  },
  colRight: {
    width: '48%',
  },
  label: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  value: {
    color: '#333',
  },
});