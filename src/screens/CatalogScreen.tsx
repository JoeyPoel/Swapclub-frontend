import { lightTheme } from '@/src/theme/theme';
import React, { useState } from 'react';
import { FlatList, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import CatalogCard from '../components/CatalogCard';
import CategoryFilter from '../components/CategoryFilter';
import SearchBar from '../components/Searchbar';
import { dummyCatalogData } from '../data/dummyCatalogData';
import { dummyCategories } from '../data/dummyCategories';

const theme = lightTheme;

export default function CatalogScreen() {
  const { width } = useWindowDimensions();
  const spacing = 5;
  const numColumns = 2;
  const cardWidth = (width - spacing * (numColumns + 1)) / numColumns;

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchResults, setSearchResults] = useState(dummyCatalogData);

  const handleLikePress = (item: any, liked: boolean) => {
    console.log(`${item.name} liked status:`, liked);
  };

  const handleActionPress = (item: any) => {
    console.log('Action pressed for:', item.name);
  };

  // Filter first by category, then by search
  const filteredByCategory =
    selectedCategory === 'all'
      ? dummyCatalogData
      : dummyCatalogData.filter((item) => item.categoryId === selectedCategory);

  // Apply search results on top of category filter
  const displayedData = searchResults.filter((item) =>
    filteredByCategory.some((catItem) => catItem.id === item.id)
  );

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <CategoryFilter
        categories={dummyCategories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <SearchBar
        data={filteredByCategory} // always filter from category-filtered full list
        keys={['name', 'brand']}
        placeholder="Search by name or brand"
        onSearchResults={setSearchResults}
      />

      {displayedData.length === 0 ? (
        <View style={styles.noDataContainer}>
          <Text style={[styles.noDataText, { color: theme.colors.lightText }]}>
            No items found
          </Text>
        </View>
      ) : (
        <FlatList
          data={displayedData}
          keyExtractor={(item) => item.id}
          numColumns={numColumns}
          contentContainerStyle={{ padding: spacing }}
          renderItem={({ item, index }) => (
            <View
              style={{
                marginLeft: index % numColumns === 0 ? 0 : spacing / 2,
                marginRight: index % numColumns === 0 ? spacing / 2 : 0,
                marginBottom: spacing,
              }}
            >
              <CatalogCard
                cardWidth={cardWidth}
                name={item.name}
                brand={item.brand}
                size={item.size}
                gender={item.gender}
                points={item.points}
                grade={item.grade}
                thumbnail={item.thumbnail}
                onLikePress={(liked) => handleLikePress(item, liked)}
                onActionPress={() => handleActionPress(item)}
              />
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  noDataContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noDataText: {
    fontSize: 18,
  },
});
