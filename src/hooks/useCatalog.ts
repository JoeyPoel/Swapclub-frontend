import { getAllProducts } from "@/src/services/catalog";
import { Category, Condition, Gender, Size } from "@/src/types/enums";
import { IProduct } from "@/src/types/product";
import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { useProductLikes } from "./useProductLikes";

export interface SpecFilters {
    gender?: Gender | 'All';
    size?: Size | 'All';
    condition?: Condition | 'All';
    colors?: string[];
    brands?: string[];
    subCategories?: string[];
    minPrice?: string;
    maxPrice?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
}

export const useCatalog = () => {
    const [products, setProducts] = useState<IProduct[]>([]);
    const [initialLoading, setInitialLoading] = useState(true);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
    const [searchResults, setSearchResults] = useState<IProduct[]>([]);
    const [specFilters, setSpecFilters] = useState<SpecFilters>({});

    const {
        likedProductIds,
        fetchCustomerLikesIds,
        refreshLikes,
        toggleLikeStatus,
        mergeLikesInProducts
    } = useProductLikes();

    useFocusEffect(
        useCallback(() => {
            if (products.length > 0) {
                refreshLikes();
            }
        }, [products.length, refreshLikes])
    );

    // Update products with likes when likedProductIds changes
    useEffect(() => {
        if (products.length > 0) {
            setProducts(prev => mergeLikesInProducts(prev, likedProductIds));
            setSearchResults(prev => mergeLikesInProducts(prev, likedProductIds));
        }
    }, [likedProductIds]);

    useEffect(() => {
        const loadProducts = async () => {
            let currentProducts: IProduct[] = [];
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
                    sortBy: specFilters.sortBy,
                    sortOrder: specFilters.sortOrder,
                };


                // 1. Fetch products primarily
                const productData = await getAllProducts(filters);
                currentProducts = productData;

                // 2. Set products immediately so user sees them
                setProducts(productData);
                setSearchResults(productData);
                setLoading(false); // Stop generic loading indicator
                setInitialLoading(false);

                // 3. Fetch likes in background
                fetchCustomerLikesIds().then((fetchedLikedIds) => {
                    if (fetchedLikedIds && fetchedLikedIds.size > 0) {
                        const productsWithLikes = mergeLikesInProducts(currentProducts, fetchedLikedIds);
                        setProducts(productsWithLikes);
                        setSearchResults(productsWithLikes);
                        refreshLikes();
                    }
                }).catch(err => {
                    console.error("Background like fetch failed", err);
                });

            } catch (error) {
                console.error("Failed to load products:", error);
                setLoading(false);
                setInitialLoading(false);
            }
        };

        loadProducts();
    }, [selectedCategory, specFilters]);

    const handleLikeToggle = (productId: string, isLiked: boolean) => {
        toggleLikeStatus(productId, isLiked, (pid: string, newStatus: boolean) => {
            // Optimistic callback to update local lists
            const updateList = (list: IProduct[]) => list.map(p =>
                p.licensePlate === pid ? { ...p, isLiked: newStatus } : p
            );
            setProducts(prev => updateList(prev));
            setSearchResults(prev => updateList(prev));
        });
    };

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
        handleLikeToggle,
    };
};
