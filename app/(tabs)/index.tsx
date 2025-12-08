import CatalogCard from "@/src/components/CatalogCard";
import { CatalogHeader } from "@/src/components/CatalogHeader";
import { FilterSidebar } from "@/src/components/FilterSidebar";
import SearchBar from "@/src/components/Searchbar";
import { dummyCategories } from "@/src/data/Categories";
import { useCatalog } from "@/src/hooks/useCatalog";
import { Routes } from "@/src/routes/routes";
import { useTheme } from '@/src/theme/ThemeContext';
import { router } from "expo-router";
import { LayoutGrid, SlidersHorizontal } from 'lucide-react-native';
import React, { useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, TouchableOpacity, useWindowDimensions, View } from 'react-native';

export default function CatalogScreen() {
    const { theme } = useTheme();
    const styles = createStyles(theme);
    const { width } = useWindowDimensions();

    const [viewMode, setViewMode] = React.useState<'grid' | 'gallery'>('grid');
    const [isFilterVisible, setIsFilterVisible] = useState(false);

    // Derived layout values
    const numColumns = viewMode === 'grid' ? 2 : 3;
    const spacing = viewMode === 'gallery' ? 2 : 5;
    const itemWidth = viewMode === 'grid'
        ? (width - 40 - spacing) / 2
        : (width - 40 - spacing * 2) / 3;

    const {
        loading,
        initialLoading,
        displayedProducts,
        selectedCategory,
        setSelectedCategory,
        setSearchResults,
        specFilters,
        setSpecFilters,
        byCategory,
    } = useCatalog();

    const handleApplyFilters = (newFilters: any) => {
        setSpecFilters(newFilters);
        // useCatalog's useEffect will define reloading
    };

    const handleClearFilters = () => {
        setSpecFilters({
            gender: 'All',
            size: 'All',
            condition: 'All'
        });
    };

    if (initialLoading) {
        return (
            <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <ActivityIndicator size="large" color={theme.colors.primary} />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.searchOverlay}>
                <View style={{ flex: 1, marginRight: 10 }}>
                    <SearchBar
                        data={byCategory}
                        keys={['name', 'brand']}
                        placeholder="Search by name or brand"
                        onSearchResults={setSearchResults}
                    />
                </View>

                <TouchableOpacity
                    style={[styles.iconButton, { marginRight: 8 }]}
                    onPress={() => setIsFilterVisible(true)}
                >
                    <SlidersHorizontal size={24} color={theme.colors.text} />
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.iconButton}
                    onPress={() => setViewMode(viewMode === 'grid' ? 'gallery' : 'grid')}
                >
                    {viewMode === 'grid' ? (
                        <LayoutGrid size={24} color={theme.colors.text} />
                    ) : (
                        <LayoutGrid size={24} color={theme.colors.text} style={{ opacity: 0.5 }} />
                    )}
                </TouchableOpacity>
            </View>

            <FlatList
                key={viewMode} // Force re-render when switching modes
                data={displayedProducts}
                keyExtractor={(item) => item.licensePlate}
                numColumns={numColumns}
                contentContainerStyle={{ paddingBottom: 30 }}
                ListHeaderComponentStyle={{ zIndex: 1000, elevation: 1000 }}

                ListHeaderComponent={
                    <CatalogHeader
                        categories={dummyCategories}
                        selectedCategory={selectedCategory}
                        onSelectCategory={setSelectedCategory}
                    />
                }

                renderItem={({ item, index }) => (
                    <View
                        style={{
                            marginLeft: index % numColumns === 0 ? 0 : spacing / 2,
                            marginRight: index % numColumns === numColumns - 1 ? 0 : spacing / 2,
                            marginBottom: spacing,
                            zIndex: 1, // Ensure cards are below filters
                        }}
                    >
                        <CatalogCard
                            variant={viewMode}
                            cardWidth={itemWidth}
                            name={item.name}
                            brand={item.brand}
                            size={item.size}
                            gender={item.gender}
                            points={item.price || item.points}
                            grade={item.grade?.condition || 'Unknown'} // Mapped nested condition
                            thumbnail={item.pictures && item.pictures.length > 0 ? { uri: item.pictures[0] } : require('../../assets/images/productExample.png')}
                            onCardPress={() => router.push(Routes.DETAIL(item.licensePlate))}
                        />
                    </View>
                )}
            />

            <FilterSidebar
                visible={isFilterVisible}
                onClose={() => setIsFilterVisible(false)}
                currentFilters={specFilters}
                onApply={handleApplyFilters}
                onClear={handleClearFilters}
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
    searchOverlay: {
        position: 'absolute',
        top: 20,
        left: 20,
        right: 20,
        zIndex: 1000, // Highest
        elevation: 20, // For Android
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconButton: {
        backgroundColor: theme.colors.cardBackground,
        padding: 12,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        height: 50,
        width: 50,
    }
});