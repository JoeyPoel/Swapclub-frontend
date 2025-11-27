import { useTheme } from '@/src/theme/ThemeContext';
import { FontAwesome } from '@expo/vector-icons';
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
  placeholder = 'Search...',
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

const createStyles = (theme: any) => StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.cardBackground,
    borderRadius: 25,
    paddingHorizontal: 16,
    paddingVertical: 8,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    minHeight: 50,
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
