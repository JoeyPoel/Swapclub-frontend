import { useTheme } from '@/src/theme/ThemeContext';
import React, {useEffect, useState} from 'react';
import { FlatList, StyleSheet, useWindowDimensions, View } from 'react-native';
import CatalogCard from "@/src/components/CatalogCard";
import CategoryFilter from "@/src/components/CategoryFilter";
import SearchBar from "@/src/components/Searchbar";
import { SpecificationFilter } from "@/src/components/SpecificationFilter";
import { dummyCatalogData} from "@/src/data/dummyCatalogData";
import { dummyCategories} from "@/src/data/dummyCategories";
import {router} from "expo-router";
import {Routes} from "@/src/routes/routes";
import {initDevToken} from "@/src/services/api";

export default function CatalogScreen() {
    //TODO: REMOVE LATER - DEVELOPMENT TESTING ONLY!
    // The token setter should be moved login functionality is created.
    useEffect(() => {
        initDevToken().then();
    }, []);

    const { theme } = useTheme();
    const styles = createStyles(theme);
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

    return (
        <View style={styles.container}>
            <View style={styles.searchOverlay}>
                <SearchBar
                    data={byCategory}
                    keys={['name', 'brand']}
                    placeholder="Search by name or brand"
                    onSearchResults={setSearchResults}
                />
            </View>

            <FlatList
                data={displayed}
                keyExtractor={(item) => item.id}
                numColumns={numColumns}
                contentContainerStyle={{ paddingBottom: 30 }}
                ListHeaderComponentStyle={{ zIndex: 1000, elevation: 1000 }}

                ListHeaderComponent={
                    <View style={styles.headerWrapper}>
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
                                    key: 'grade',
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
                }

                renderItem={({ item, index }) => (
                    <View
                        style={{
                            marginLeft: index % numColumns === 0 ? 0 : spacing / 2,
                            marginRight: index % numColumns === 0 ? spacing / 2 : 0,
                            marginBottom: spacing,
                            zIndex: 1, // Ensure cards are below filters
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
                            onActionPress={() => router.push(Routes.DETAIL(item.id))}
                        />
                    </View>
                )}
            />
        </View>
    );
}

const createStyles = (theme: any) => StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 20,
        backgroundColor: theme.colors.background
    },

    headerWrapper: {
        backgroundColor: theme.colors.background,
        paddingTop: 80,
        paddingBottom: 10,
        zIndex: 100, // Higher than cards
        elevation: 10, // For Android
    },

    searchOverlay: {
        position: 'absolute',
        top: 20,
        left: 20,
        right: 20,
        zIndex: 1000, // Highest
        elevation: 20, // For Android
    },
});