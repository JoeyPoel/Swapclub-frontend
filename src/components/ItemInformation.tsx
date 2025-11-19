import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';

type Entry = {
  icon?: React.ElementType;
  label: string;
  value: string | number;
};

type Props = {
  entries: Entry[];
  containerStyle?: ViewStyle;
};

export default function ItemInformation({ entries, containerStyle }: Props) {
  return (
    <View style={[styles.container, containerStyle]}>
      {entries.map((entry, idx) => {
        const Icon = entry.icon;

        return (
          <View key={idx} style={styles.row}>
            {/* LABEL + ICON */}
            <View style={styles.labelRow}>
              {Icon ? <Icon size={18} color="#1A5D7A" style={styles.icon} /> : null}
              <Text style={styles.label}>{entry.label}</Text>
            </View>

            {/* VALUE UNDERNEATH */}
            <Text style={styles.value}>{String(entry.value)}</Text>
          </View>
        );
      })}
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
    marginBottom: 16,
  },

  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },

  icon: {
    marginRight: 8,
  },

  label: {
    fontWeight: 'bold',
    fontSize: 15,
  },

  value: {
    color: '#333',
    fontSize: 14,
    marginLeft: 26, // aligns value under label (because icon takes space)
  },
});
