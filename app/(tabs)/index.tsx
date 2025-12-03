import CatalogCard from "@/src/components/CatalogCard";
import CategoryFilter from "@/src/components/CategoryFilter";
import SearchBar from "@/src/components/Searchbar";
import { SpecificationFilter } from "@/src/components/SpecificationFilter";
import { dummyCategories } from "@/src/data/dummyCategories";
import { Routes } from "@/src/routes/routes";
import { initDevToken } from "@/src/services/api";
import { getAllProducts } from "@/src/services/catalog";
import { useTheme } from '@/src/theme/ThemeContext';
import { Category, Condition, Gender, Size } from "@/src/types/enums";
import { IProduct } from "@/src/types/product";
import { router } from "expo-router";
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, useWindowDimensions, View } from 'react-native';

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

    const [products, setProducts] = useState<IProduct[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
    const [searchResults, setSearchResults] = useState<IProduct[]>([]);
    const [specFilters, setSpecFilters] = useState<{
        gender?: Gender | 'All';
        size?: Size | 'All';
        condition?: Condition | 'All';
    }>({});

    useEffect(() => {
        loadProducts();
    }, []);
    const loadProducts = async () => {
        try {
            setLoading(true);
            const categoryParam = selectedCategory === 'all' ? undefined : selectedCategory;
            const data = await getAllProducts(
                categoryParam,
                specFilters.size === 'All' ? undefined : specFilters.size,
                specFilters.condition === 'All' ? undefined : specFilters.condition,
                specFilters.gender === 'All' ? undefined : specFilters.gender
            );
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
            if (value === 'All' || !value) return true;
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
                                        { label: 'Male', value: Gender.MALE },
                                        { label: 'Female', value: Gender.FEMALE },
                                        { label: 'Unisex', value: Gender.UNISEX },
                                    ],
                                },
                                {
                                    key: 'size',
                                    title: 'Size',
                                    options: [
                                        { label: 'S', value: Size.S },
                                        { label: 'M', value: Size.M },
                                        { label: 'L', value: Size.L },
                                    ],
                                },
                                {
                                    key: 'condition',
                                    title: 'Condition',
                                    options: [
                                        { label: 'Like New', value: Condition.LIKE_NEW },
                                        { label: 'New', value: Condition.NEW },
                                        { label: 'Used', value: Condition.USED },
                                    ],
                                },
                            ]}
                            onChange={(filters) => setSpecFilters(filters as any)}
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