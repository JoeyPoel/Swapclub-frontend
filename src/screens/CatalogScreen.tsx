import React from 'react';
import { View, FlatList, useWindowDimensions } from 'react-native';
import CatalogCard from '../components/CatalogCard';
import { dummyCatalogData } from '../data/dummyCatalogData';

export default function CatalogScreen() {
  const { width } = useWindowDimensions();
  const spacing = 5;
  const numColumns = 2;
  const cardWidth = (width - spacing * (numColumns + 1)) / numColumns;

  const handleLikePress = (item: any, liked: boolean) => {
    console.log(`${item.name} liked status:`, liked);
  };

  const handleActionPress = (item: any) => {
    console.log('Action pressed for:', item.name);
  };

  return (
    <FlatList
      data={dummyCatalogData}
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
  );
}
