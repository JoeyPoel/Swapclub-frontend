import { useTheme } from '@/src/theme/ThemeContext';
import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';

type Props = {
  description: string;
  containerStyle?: ViewStyle;
};

export default function Description({ description, containerStyle }: Props) {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={styles.label}>Description</Text>
      <Text style={styles.text}>{description}</Text>
    </View>
  );
}

const createStyles = (theme: any) => StyleSheet.create({
  container: {
    padding: 14,
    borderRadius: 8,
    marginBottom: 20,
  },
  label: {
    fontWeight: 'bold',
    marginBottom: 6,
    fontSize: 16,
    color: theme.colors.text,
  },
  text: {
    color: theme.colors.text,
    fontSize: 14,
    lineHeight: 20,
  },
});
