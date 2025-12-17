import { useAuth } from "@/src/components/AuthProvider";
import CatalogCard from "@/src/components/CatalogScreen/CatalogCard/CatalogCard";
import CategoryFilter from "@/src/components/CatalogScreen/CategoryFilter";
import { FilterSidebar } from "@/src/components/CatalogScreen/FilterSidebar";
import SearchBar from "@/src/components/CatalogScreen/Searchbar";
import { useModal } from "@/src/components/ModalProvider";
import { dummyCategories } from "@/src/data/Categories";
import { useCatalog } from "@/src/hooks/useCatalog";
import { Routes } from "@/src/routes/routes";
import { useTheme } from '@/src/theme/ThemeContext';
import { router } from "expo-router";
import { Grid3x3, LayoutGrid, Rows, SlidersHorizontal } from 'lucide-react-native';
import React, { useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, TouchableOpacity, useWindowDimensions, View } from 'react-native';

export default function CatalogScreen() {

    const { theme } = useTheme();
    const styles = createStyles(theme);
    const { width } = useWindowDimensions();

    const [viewMode, setViewMode] = React.useState<'grid' | 'gallery' | 'list'>('grid');
    const [isFilterVisible, setIsFilterVisible] = useState(false);

    // Derived layout values
    const numColumns = viewMode === 'gallery' ? 3 : (viewMode === 'list' ? 1 : 2);
    const spacing = viewMode === 'gallery' ? 2 : 5;

    // Calculate item width based on mode
    let itemWidth: number;
    if (viewMode === 'list') {
        // Use Math.floor to ensure integer values avoiding sub-pixel overflow
        itemWidth = Math.floor(width - 40);
    } else if (viewMode === 'gallery') {
        itemWidth = Math.floor((width - 40 - spacing * 2) / 3);
    } else {
        // Grid default
        itemWidth = Math.floor((width - 40 - spacing) / 2);
    }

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
        handleLikeToggle,
    } = useCatalog();

    const { isLoggedIn } = useAuth();
    const { showLoginModal } = useModal();

    const onLikePress = (id: string, currentIsLiked: boolean) => {
        if (!isLoggedIn) {
            showLoginModal();
            return;
        }
        handleLikeToggle(id, currentIsLiked);
    };

    const handleApplyFilters = (newFilters: any) => {
        setSpecFilters(newFilters);
        // useCatalog's useEffect will define reloading
    };

    const handleClearFilters = () => {
        setSpecFilters({
            gender: 'All',
            size: 'All',
            condition: 'All',
            colors: [],
            brands: [],
            subCategories: [],
            minPrice: '',
            maxPrice: ''
        });
    };

    const toggleViewMode = () => {
        if (viewMode === 'grid') setViewMode('gallery');
        else if (viewMode === 'gallery') setViewMode('list');
        else setViewMode('grid');
    };

    const renderViewIcon = () => {
        if (viewMode === 'grid') return <LayoutGrid size={24} color={theme.colors.text} />;
        if (viewMode === 'gallery') return <Grid3x3 size={24} color={theme.colors.text} />;
        return <Rows size={24} color={theme.colors.text} />;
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
            {/* Categories Top (Fixed) */}
            <View style={{ marginBottom: 10, paddingTop: 10 }}>
                <CategoryFilter
                    categories={dummyCategories}
                    selectedCategory={selectedCategory}
                    onSelectCategory={setSelectedCategory}
                />
            </View>

            {/* Search Row: [Search] [Filter] [ViewToggle] */}
            <View style={styles.headerControlRow}>
                {/* Search Bar (flex) */}
                <View style={{ flex: 1, marginRight: 10 }}>
                    <SearchBar
                        data={byCategory}
                        keys={['name', 'brand']}
                        placeholder="Search Name or Brand"
                        onSearchResults={setSearchResults}
                    />
                </View>

                {/* Filter Button */}
                <TouchableOpacity
                    style={[styles.iconButton, { marginRight: 10 }]}
                    onPress={() => setIsFilterVisible(true)}
                >
                    <SlidersHorizontal size={24} color={theme.colors.text} />
                </TouchableOpacity>

                {/* View Toggle (Right) */}
                <TouchableOpacity
                    style={styles.iconButton}
                    onPress={toggleViewMode}
                >
                    {renderViewIcon()}
                </TouchableOpacity>
            </View>

            <FlatList
                key={viewMode} // Force re-render when switching modes
                data={displayedProducts}
                keyExtractor={(item) => item.licensePlate}
                numColumns={numColumns}
                contentContainerStyle={{ paddingBottom: 30 }}
                // removed ListHeaderComponent

                renderItem={({ item, index }) => (
                    <View
                        style={{
                            marginLeft: index % numColumns === 0 ? 0 : spacing / 2,
                            marginRight: index % numColumns === numColumns - 1 ? 0 : spacing / 2,
                            marginBottom: spacing,
                            zIndex: 1,
                        }}
                    >
                        <CatalogCard
                            variant={viewMode}
                            cardWidth={itemWidth}
                            name={item.name}
                            brand={typeof item.brand === 'object' ? item.brand.name : item.brand}
                            size={item.size}
                            gender={item.gender}
                            points={item.price || item.points}
                            grade={item.grade?.condition || 'Unknown'} // Mapped nested condition
                            thumbnail={item.pictures && item.pictures.length > 0 ? { uri: item.pictures[0] } : require('../../assets/images/productExample.png')}
                            isLiked={item.isLiked}
                            productId={item.licensePlate}
                            // Pass current item.isLiked (or false) to handleLikeToggle which requires current state
                            onLikePress={(id) => onLikePress(id, item.isLiked || false)}
                            onCardPress={() => router.push(Routes.DETAIL(item.licensePlate))}
                        />
                    </View>

                )}
            />

            <FilterSidebar
                visible={isFilterVisible}
                onClose={() => setIsFilterVisible(false)}
                currentFilters={useMemo(() => ({
                    gender: specFilters?.gender ?? 'All',
                    size: specFilters?.size ?? 'All',
                    condition: specFilters?.condition ?? 'All',
                    colors: specFilters?.colors ?? [],
                    brands: specFilters?.brands ?? [],
                    subCategories: specFilters?.subCategories ?? [],
                    minPrice: specFilters?.minPrice ?? '',
                    maxPrice: specFilters?.maxPrice ?? '',
                }), [specFilters])}
                onApply={handleApplyFilters}
                onClear={handleClearFilters}
                selectedCategory={selectedCategory === 'all' ? undefined : selectedCategory}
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
    headerControlRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
        zIndex: 10,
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