import { LoginRequiredModal } from "@/app/modals/LoginRequiredModal";
import { useAuth } from "@/src/components/AuthProvider";
import CatalogCard from "@/src/components/CatalogCard";
import { CatalogHeader } from "@/src/components/CatalogHeader";
import SearchBar from "@/src/components/Searchbar";
import { dummyCategories } from "@/src/data/Categories";
import { useCatalog } from "@/src/hooks/useCatalog";
import { Routes } from "@/src/routes/routes";
import { useTheme } from '@/src/theme/ThemeContext';
import { router } from "expo-router";
import React, { useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, useWindowDimensions, View } from 'react-native';

export default function CatalogScreen() {

    const { theme } = useTheme();
    const styles = createStyles(theme);
    const { width } = useWindowDimensions();
    const spacing = 5;
    const numColumns = 2;
    const cardWidth = (width - 40 - spacing * (numColumns - 1)) / numColumns;

    const {
        loading,
        initialLoading,
        displayedProducts,
        selectedCategory,
        setSelectedCategory,
        setSearchResults,
        setSpecFilters,
        byCategory,
        handleLikeToggle,
    } = useCatalog();

    const { isLoggedIn } = useAuth();
    const [loginModalVisible, setLoginModalVisible] = useState(false);

    const onLikePress = (id: string, currentIsLiked: boolean) => {
        if (!isLoggedIn) {
            setLoginModalVisible(true);
            return;
        }
        handleLikeToggle(id, currentIsLiked);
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
                <SearchBar
                    data={byCategory}
                    keys={['name', 'brand']}
                    placeholder="Search by name or brand"
                    onSearchResults={setSearchResults}
                />
            </View>

            <FlatList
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
                        onSpecFiltersChange={(filters) => setSpecFilters(filters as any)}
                    />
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
                            points={item.price || item.points}
                            grade={item.grade?.condition || 'Unknown'} // Mapped nested condition
                            thumbnail={item.pictures && item.pictures.length > 0 ? { uri: item.pictures[0] } : require('../../assets/images/productExample.png')}
                            onActionPress={() => router.push(Routes.DETAIL(item.licensePlate))}
                            isLiked={item.isLiked}
                            productId={item.licensePlate}
                            // Pass current item.isLiked (or false) to handleLikeToggle which requires current state
                            onLikePress={(id) => onLikePress(id, item.isLiked || false)}
                        />
                    </View>

                )}
            />
            <LoginRequiredModal
                visible={loginModalVisible}
                onClose={() => setLoginModalVisible(false)}
                onLoginPress={() => router.push((Routes.LOGIN_CUSTOMER) as any)}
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
    },
});