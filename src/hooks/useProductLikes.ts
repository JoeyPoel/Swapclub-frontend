import { getLikedProducts, toggleLike } from "@/src/services/like";
import { getCustomer } from "@/src/services/login";
import { IProduct } from "@/src/types/product";
import { useCallback, useState } from 'react';

export const useProductLikes = () => {
    const [likedProductIds, setLikedProductIds] = useState<Set<string>>(new Set());

    // Helper to fetch liked product IDs for the current user
    const fetchCustomerLikesIds = useCallback(async (): Promise<Set<string> | null> => {
        try {
            const customerData = await getCustomer().catch(() => null);
            if (customerData && customerData.customerId) {
                const likedProducts = await getLikedProducts(customerData.customerId);
                return new Set(likedProducts.map(p => p.productLicensePlate));
            }
        } catch (e) {
            console.error("Failed to load likes", e);
        }
        return null;
    }, []);
    
    // Refresh likes from backend
    const refreshLikes = useCallback(async () => {
        const ids = await fetchCustomerLikesIds();
        if (ids) {
            setLikedProductIds(ids);
        }
    }, [fetchCustomerLikesIds]);

    // Optimistically toggle a like
    // Returns a function that updates the product list's optimized state
    const toggleLikeStatus = useCallback(async (
        productId: string,
        currentIsLiked: boolean,
        onUpdate: (productId: string, newStatus: boolean) => void
    ) => {
        // 1. Optimistic Update
        onUpdate(productId, !currentIsLiked);

        // Update local set immediately for consistency
        setLikedProductIds(prev => {
            const newSet = new Set(prev);
            if (currentIsLiked) {
                newSet.delete(productId);
            } else {
                newSet.add(productId);
            }
            return newSet;
        });

        try {
            // 2. Perform Request
            await toggleLike(productId);
        } catch (error) {
            console.error("Failed to toggle like:", error);
            // 3. Revert on Failure
            onUpdate(productId, currentIsLiked);
            setLikedProductIds(prev => {
                const reverted = new Set(prev);
                if (currentIsLiked) reverted.add(productId);
                else reverted.delete(productId);
                return reverted;
            });
        }
    }, []);

    // Helper to merge likes into a product list
    const mergeLikesInProducts = useCallback((products: IProduct[], ids: Set<string> | null): IProduct[] => {
        const safeIds = ids || likedProductIds;
        return products.map(p => ({
            ...p,
            isLiked: safeIds.has(p.licensePlate)
        }));
    }, [likedProductIds]);

    return {
        likedProductIds,
        fetchCustomerLikesIds,
        refreshLikes,
        toggleLikeStatus,
        mergeLikesInProducts
    };
};
