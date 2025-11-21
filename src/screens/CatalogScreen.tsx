import { lightTheme } from '@/src/theme/theme';
import React, { useState } from 'react';
import { FlatList, StyleSheet, useWindowDimensions, View } from 'react-native';
import CatalogCard from '../components/CatalogCard';
import CategoryFilter from '../components/CategoryFilter';
import SearchBar from '../components/Searchbar';
import { SpecificationFilter } from '../components/SpecificationFilter';
import { dummyCatalogData } from '../data/dummyCatalogData';
import { dummyCategories } from '../data/dummyCategories';
import { useNavigation } from '@react-navigation/native';

const theme = lightTheme;

export default function CatalogScreen() {
  const navigation = useNavigation<any>();
  const { width } = useWindowDimensions();
  const spacing = 5;
  const numColumns = 2;
  const cardWidth = (width - 40 - spacing * (numColumns - 1)) / numColumns;

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchResults, setSearchResults] = useState(dummyCatalogData);
  const [specFilters, setSpecFilters] = useState<Record<string, any>>({});

  const byCategory =
    selectedCategory === 'all'
      ? dummyCatalogData
      : dummyCatalogData.filter((i) => i.categoryId === selectedCategory);

  const bySearch = searchResults.filter((i) =>
    byCategory.some((c) => c.id === i.id)
  );

  const bySpecs = bySearch.filter((item) => {
    return Object.entries(specFilters).every(([key, value]) => {
      if (value === 'All') return true;
      const itemValue = (item as any)[key];
      if (Array.isArray(itemValue)) return itemValue.includes(value);
      return itemValue === value;
    });
  });

  const displayed = bySpecs;

  const renderHeader = () => (
    <View style={{ backgroundColor: 'transparent', paddingTop: 60 }}>
      <CategoryFilter
        categories={dummyCategories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />
      <SpecificationFilter
        filters={[
          {
            key: 'gender',
            title: 'Gender',
            options: [
              { label: 'Male', value: 'Male' },
              { label: 'Female', value: 'Female' },
              { label: 'Unisex', value: 'Unisex' },
            ],
          },
          {
            key: 'size',
            title: 'Size',
            options: [
              { label: 'S', value: 'S' },
              { label: 'M', value: 'M' },
              { label: 'L', value: 'L' },
            ],
          },
          {
            key: 'condition',
            title: 'Condition',
            options: [
              { label: 'Like New', value: 'Like new' },
              { label: 'Lightly worn', value: 'Lightly worn' },
              { label: 'Well worn', value: 'Well worn' },
            ],
          },
        ]}
        onChange={setSpecFilters}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={displayed}
        keyExtractor={(item) => item.id}
        numColumns={numColumns}
        contentContainerStyle={{ paddingBottom: 20 }}
        ListHeaderComponent={renderHeader}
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
              onActionPress={() =>
                navigation.navigate('Detail', { itemId: item.id })
              }
            />
          </View>
        )}
      />
      <View style={styles.searchOverlay}>
        <SearchBar
          data={byCategory}
          keys={['name', 'brand']}
          placeholder="Search by name or brand"
          onSearchResults={setSearchResults}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: theme.colors.background },
  noDataContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  noDataText: { fontSize: 18, color: theme.colors.text },
  searchOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
});
