import { useTheme } from '@/src/theme/ThemeContext';
import levenshtein from 'fast-levenshtein';
import React, { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

interface SearchBarProps<T> {
  data: T[];
  keys: (keyof T)[];
  placeholder?: string;
  onSearchResults: (results: T[]) => void;
}

export default function SearchBar<T extends Record<string, any>>({
  data,
  keys,
  placeholder = 'Search Name or Brand',
  onSearchResults,
}: SearchBarProps<T>) {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const [query, setQuery] = useState('');

  const handleChange = (text: string) => {
    setQuery(text);

    if (!text) {
      onSearchResults(data);
      return;
    }

    const results = data.filter((item) =>
      keys.some((key) => {
        let value = item[key];
        if (value && typeof value === 'object' && 'name' in value) {
          value = (value as any).name;
        }
        if (!value || typeof value !== 'string') return false;
        const distance = levenshtein.get(text.toLowerCase(), value.toLowerCase());
        const maxDistance = Math.floor(value.length * 0.4);
        return distance <= maxDistance || value.toLowerCase().includes(text.toLowerCase());
      })
    );

    onSearchResults(results);
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.secondary}
        value={query}
        onChangeText={handleChange}
        autoCorrect={false}
        autoCapitalize="none"
      />
    </View>
  );
}

const createStyles = (theme: any) => StyleSheet.create({
  container: {
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.text,
    minHeight: 40,
    justifyContent: 'flex-end',
  },
  input: {
    fontSize: 16,
    color: theme.colors.text,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
});
