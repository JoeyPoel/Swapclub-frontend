import { useTheme } from '@/src/theme/ThemeContext';
import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';

type Entry = {
  label: string;
  value?: string | number;
};

type Props = {
  entries: Entry[][];
  containerStyle?: ViewStyle;
};

export default function GradingInformation({ entries = [], containerStyle }: Props) {
  const { theme } = useTheme();
  const styles = createStyles(theme);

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

const createStyles = (theme: any) => StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: theme.colors.dropdownBorder,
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
    color: theme.colors.text,
  },
  value: {
    color: theme.colors.text,
  },
});