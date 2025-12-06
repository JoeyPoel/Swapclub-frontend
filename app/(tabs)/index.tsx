import CatalogCard from "@/src/components/CatalogCard";
import CategoryFilter from "@/src/components/CategoryFilter";
import SearchBar from "@/src/components/Searchbar";
import { SpecificationFilter } from "@/src/components/SpecificationFilter";
import { dummyCategories } from "@/src/data/dummyCategories";
import { Routes } from "@/src/routes/routes";
// import { initDevToken } from "@/src/services/api";
import { getAllProducts } from "@/src/services/catalog";
import { useTheme } from '@/src/theme/ThemeContext';
import { IProduct } from "@/src/types/product";
import { router } from "expo-router";
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, useWindowDimensions, View } from 'react-native';

export default function CatalogScreen() {
    //TODO: REMOVE LATER - DEVELOPMENT TESTING ONLY!
    // The token setter should be moved login functionality is created.
    // useEffect(() => {
    //     initDevToken().then();
    // }, []);

    const { theme } = useTheme();
    const styles = createStyles(theme);
    const { width } = useWindowDimensions();
    const spacing = 5;
    const numColumns = 2;
    const cardWidth = (width - 40 - spacing * (numColumns - 1)) / numColumns;

    const [products, setProducts] = useState<IProduct[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [searchResults, setSearchResults] = useState<IProduct[]>([]);
    const [specFilters, setSpecFilters] = useState<Record<string, any>>({});

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        try {
            setLoading(true);
            const data = await getAllProducts();
            setProducts(data);
            setSearchResults(data); // Initialize search results
        } catch (error) {
            console.error("Failed to load products:", error);
        } finally {
            setLoading(false);
        }
    };

    const byCategory =
        selectedCategory === 'all'
            ? products
            : products.filter((i) => i.category === selectedCategory);

    // Ensure search results are within the selected category
    const bySearch = searchResults.filter((i) =>
        byCategory.some((c) => c.licensePlate === i.licensePlate)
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

    if (loading) {
        return (
            <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <ActivityIndicator size="large" color={theme.colors.primary} />
            </View>
        );
    }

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
                keyExtractor={(item) => item.licensePlate}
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
                                    key: 'condition', // Changed from 'grade' to 'condition' to match IProduct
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
                            grade={item.condition} // Mapped condition to grade prop
                            thumbnail={item.pictures && item.pictures.length > 0 ? { uri: item.pictures[0] } : require('../../assets/images/productExample.png')}
                            onActionPress={() => router.push(Routes.DETAIL(item.licensePlate))}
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