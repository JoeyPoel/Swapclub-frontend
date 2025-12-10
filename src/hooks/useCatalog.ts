import { getAllProducts } from "@/src/services/catalog";
import { Category, Condition, Gender, Size } from "@/src/types/enums";
import { IProduct } from "@/src/types/product";
import { useEffect, useState } from 'react';

export interface SpecFilters {
    gender?: Gender | 'All';
    size?: Size | 'All';
    condition?: Condition | 'All';
    colors?: string[];
    brands?: string[];
    subCategories?: string[];
    minPrice?: string;
    maxPrice?: string;
}

export const useCatalog = () => {
    const [products, setProducts] = useState<IProduct[]>([]);
    const [initialLoading, setInitialLoading] = useState(true);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
    const [searchResults, setSearchResults] = useState<IProduct[]>([]);
    const [specFilters, setSpecFilters] = useState<SpecFilters>({});


    useEffect(() => {
        const loadProducts = async () => {
            try {
                setLoading(true);
                const categoryParam = selectedCategory === 'all' ? undefined : selectedCategory;

                const filters = {
                    category: categoryParam,
                    size: specFilters.size === 'All' ? undefined : specFilters.size,
                    condition: specFilters.condition === 'All' ? undefined : specFilters.condition,
                    gender: specFilters.gender === 'All' ? undefined : specFilters.gender,
                    colors: specFilters.colors?.length ? specFilters.colors : undefined,
                    brands: specFilters.brands?.length ? specFilters.brands : undefined,
                    subCategories: specFilters.subCategories?.length ? specFilters.subCategories : undefined,
                    minPrice: specFilters.minPrice ? Number(specFilters.minPrice) : undefined,
                    maxPrice: specFilters.maxPrice ? Number(specFilters.maxPrice) : undefined,
                };

                const data = await getAllProducts(filters);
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

    const displayedProducts = bySearch;

    return {
        initialLoading,
        loading,
        displayedProducts,
        selectedCategory,
        setSelectedCategory,
        setSearchResults,
        specFilters,
        setSpecFilters,
        byCategory,
    };
};
