import React from 'react';
import { View, FlatList, useWindowDimensions } from 'react-native';
import CatalogCard from '../components/CatalogCard';

const dummyData = Array.from({ length: 12 }, (_, i) => ({ id: i.toString() }));

export default function CatalogScreen() {
  const { width } = useWindowDimensions();
  const spacing = 5;
  const numColumns = 2;
  const cardWidth = (width - spacing * (numColumns + 1)) / numColumns;

  return (
    <FlatList
      data={dummyData}
      keyExtractor={(item) => item.id}
      numColumns={numColumns}
      contentContainerStyle={{ padding: spacing }}
      renderItem={({ index }) => (
        <View
          style={{
            marginLeft: index % numColumns === 0 ? 0 : spacing / 2,
            marginRight: index % numColumns === 0 ? spacing / 2 : 0,
            marginBottom: spacing,
          }}
        >
          <CatalogCard cardWidth={cardWidth} />
        </View>
      )}
    />
  );
}
