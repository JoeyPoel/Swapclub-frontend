import React, { useState } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import levenshtein from 'fast-levenshtein';
import { lightTheme } from '@/src/theme/theme'; // Adjust import if using theme context

const theme = lightTheme;

interface SearchBarProps<T> {
  data: T[];
  keys: (keyof T)[];
  placeholder?: string;
  onSearchResults: (results: T[]) => void;
}

export default function SearchBar<T extends Record<string, any>>({
  data,
  keys,
  placeholder = 'Search...',
  onSearchResults,
}: SearchBarProps<T>) {
  const [query, setQuery] = useState('');

  const handleChange = (text: string) => {
    setQuery(text);

    if (!text) {
      onSearchResults(data);
      return;
    }

    const results = data.filter((item) =>
      keys.some((key) => {
        const value = item[key];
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
      <FontAwesome name="search" size={20} color={theme.colors.secondary} style={styles.icon} />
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

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.cardBackground,
    borderRadius: 25,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginHorizontal: 16,
    marginTop: -10,
    marginBottom: 10,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  icon: {
    marginRight: 12,
    color: theme.colors.primary,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: theme.colors.text,
  },
});
