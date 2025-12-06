import { initDevToken } from "@/src/services/api";
import { getAllProducts } from "@/src/services/catalog";
import { Category, Condition, Gender, Size } from "@/src/types/enums";
import { IProduct } from "@/src/types/product";
import { useEffect, useState } from 'react';

export interface SpecFilters {
    gender?: Gender | 'All';
    size?: Size | 'All';
    condition?: Condition | 'All';
}

export const useCatalog = () => {
    const [products, setProducts] = useState<IProduct[]>([]);
    const [initialLoading, setInitialLoading] = useState(true);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
    const [searchResults, setSearchResults] = useState<IProduct[]>([]);
    const [specFilters, setSpecFilters] = useState<SpecFilters>({});

    useEffect(() => {
        initDevToken().then();
    }, []);

    useEffect(() => {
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
                setSearchResults(data);
            } catch (error) {
                console.error("Failed to load products:", error);
            } finally {
                setLoading(false);
                setInitialLoading(false);
            }
        };

        loadProducts();
    }, [selectedCategory, specFilters]);

    const byCategory = products;

    const bySearch = searchResults.filter((i) =>
        byCategory.some((c) => c.licensePlate === i.licensePlate)
    );

    const displayedProducts = bySearch.filter((item) => {
        return Object.entries(specFilters).every(([key, value]) => {
            if (value === 'All' || !value) return true;
            const itemValue = (item as any)[key];
            if (Array.isArray(itemValue)) return itemValue.includes(value);
            return itemValue === value;
        });
    });

    return {
        initialLoading,
        loading,
        displayedProducts,
        selectedCategory,
        setSelectedCategory,
        setSearchResults,
        specFilters,
        setSpecFilters,
        byCategory, // Needed for SearchBar data
    };
};
