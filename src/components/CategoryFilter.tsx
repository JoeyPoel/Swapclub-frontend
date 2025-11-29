import { useTheme } from '@/src/theme/ThemeContext';
import React from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Category } from '../types/category';

interface CategoryFilterProps {
  categories: Category[];
  selectedCategory?: string;
  onSelectCategory?: (categoryId: string) => void;
}

export default function CategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
}: CategoryFilterProps) {
  const { theme } = useTheme();

  const renderItem = ({ item }: { item: Category }) => {
    const isSelected = item.id === selectedCategory;
    return (
      <TouchableOpacity
        onPress={() => onSelectCategory?.(item.id)}
        style={styles.itemContainer}
      >
        <Image
          source={item.image}
          style={[
            styles.image,
            { opacity: isSelected ? 1 : 0.5, borderColor: isSelected ? theme.colors.primary : 'transparent' }
          ]}
        />
        <Text style={[styles.name, { color: isSelected ? theme.colors.text : theme.colors.lightText }]}>
          {item.name}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={categories}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingHorizontal: 10 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 10,
    paddingBottom: 20
  },
  itemContainer: {
    alignItems: 'center',
    marginHorizontal: 8,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
  },
  name: {
    marginTop: 6,
    fontSize: 12,
    textAlign: 'center',
  },
});
