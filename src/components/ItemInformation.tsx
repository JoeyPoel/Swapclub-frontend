import { useTheme } from '@/src/theme/ThemeContext';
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
  const { theme } = useTheme();
  const styles = createStyles(theme);

  return (
    <View style={[styles.container, containerStyle]}>
      {entries.map((entry, idx) => {
        const Icon = entry.icon;

        return (
          <View key={idx} style={styles.row}>

            <View style={styles.labelRow}>
              {Icon ? <Icon size={18} color={theme.colors.primary} style={styles.icon} /> : null}
              <Text style={styles.label}>{entry.label}</Text>
            </View>

            <Text style={styles.value}>{String(entry.value)}</Text>
          </View>
        );
      })}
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
    color: theme.colors.text,
  },

  value: {
    color: theme.colors.text,
    fontSize: 14,
    marginLeft: 26,
  },
});
