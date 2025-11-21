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

export default function AttributeBox({ entries, containerStyle }: Props) {
  return (
    <View style={[styles.container, containerStyle]}>
      <View style={styles.horizontalRow}>

        {entries.map((e, i) => {
          const Icon = e.icon;
          return (
            <View key={i} style={styles.entryBox}>
              {Icon ? <Icon size={22} color="#1A5D7A" style={styles.icon} /> : null}
              <View style={styles.textColumn}>
                <Text style={styles.label}>{e.label}</Text>
                <Text style={styles.value}>{String(e.value)}</Text>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#E6E6E6',
    padding: 14,
    borderRadius: 8,
    marginBottom: 20,
  },

  horizontalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  entryBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },

  icon: {
    marginRight: 10,
  },

  textColumn: {
    flexDirection: 'column',
  },

  label: {
    fontWeight: 'bold',
    marginBottom: 2,
  },

  value: {
    color: '#333',
  },
});
