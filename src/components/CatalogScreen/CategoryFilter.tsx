import { useTheme } from '@/src/theme/ThemeContext';
import { CategoryItem } from '@/src/types/category';
import React from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Category } from '@/src/types/enums';

interface CategoryFilterProps {
  categories: CategoryItem[];
  selectedCategory?: Category | 'all';
  onSelectCategory?: (categoryId: Category | 'all') => void;
}

export default function CategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
}: CategoryFilterProps) {
  const { theme } = useTheme();

  const renderItem = ({ item }: { item: CategoryItem }) => {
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
        ItemSeparatorComponent={() => <View style={{ width: 16 }} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 10,
  },
  itemContainer: {
    alignItems: 'center',
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
  },
  name: {
    marginTop: 6,
    fontSize: 10,
    textAlign: 'center',
  },
});
