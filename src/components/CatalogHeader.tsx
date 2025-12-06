import CategoryFilter from "@/src/components/CategoryFilter";
import { SpecificationFilter } from "@/src/components/SpecificationFilter";
import { useTheme } from '@/src/theme/ThemeContext';
import { Category, Condition, Gender, Size } from "@/src/types/enums";
import React from 'react';
import { StyleSheet, View } from 'react-native';

interface CatalogHeaderProps {
    categories: any[]; // Replace 'any' with actual type if available, e.g. CategoryItem[]
    selectedCategory: Category | 'all';
    onSelectCategory: (category: Category | 'all') => void;
    onSpecFiltersChange: (filters: any) => void;
}

export const CatalogHeader: React.FC<CatalogHeaderProps> = ({
    categories,
    selectedCategory,
    onSelectCategory,
    onSpecFiltersChange,
}) => {
    const { theme } = useTheme();
    const styles = createStyles(theme);

    return (
        <View style={styles.headerWrapper}>
            <CategoryFilter
                categories={categories}
                selectedCategory={selectedCategory}
                onSelectCategory={onSelectCategory}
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
                onChange={onSpecFiltersChange}
            />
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
});
