import CategoryFilter from "@/src/components/CategoryFilter";
import { useTheme } from '@/src/theme/ThemeContext';
import { Category } from "@/src/types/enums";
import React from 'react';
import { StyleSheet, View } from 'react-native';

interface CatalogHeaderProps {
    categories: any[];
    selectedCategory: Category | 'all';
    onSelectCategory: (category: Category | 'all') => void;
}

export const CatalogHeader: React.FC<CatalogHeaderProps> = ({
    categories,
    selectedCategory,
    onSelectCategory,
}) => {
    const { theme } = useTheme();
    const styles = createStyles(theme);

    return (
        <View style={styles.headerWrapper}>
            <View style={styles.topRow}>
                <View style={{ flex: 1 }}>
                    <CategoryFilter
                        categories={categories}
                        selectedCategory={selectedCategory}
                        onSelectCategory={onSelectCategory}
                    />
                </View>
            </View>
        </View>
    );
};

const createStyles = (theme: any) => StyleSheet.create({
    headerWrapper: {
        backgroundColor: theme.colors.background,
        paddingTop: 80,
        paddingBottom: 10,
        zIndex: 100, // Higher than cards
        elevation: 10, // For Android
    },
    topRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingRight: 20,
    },
});
