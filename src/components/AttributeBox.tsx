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

export default function AttributeBox({ entries, containerStyle }: Props) {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  return (
    <View style={[styles.container, containerStyle]}>
      <View style={styles.horizontalRow}>

        {entries.map((e, i) => {
          const Icon = e.icon;
          return (
            <View key={i} style={styles.entryBox}>
              {Icon ? <Icon size={22} color={theme.colors.primary} style={styles.icon} /> : null}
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

const createStyles = (theme: any) => StyleSheet.create({
  container: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: theme.colors.dropdownBorder,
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
    color: theme.colors.text,
  },

  value: {
    color: theme.colors.text,
  },
});
