import {
    BrandTier,
    Category,
    Condition,
    DefectLevel,
    FabricTier,
    Gender,
    ProductState,
    Size,
    Status
} from '../types/enums';

export const formatCondition = (condition?: string | Condition): string => {
    if (!condition) return '';
    const map: Record<string, string> = {
        [Condition.LIKE_NEW]: 'Like New',
        [Condition.WORN]: 'Worn',
        [Condition.NEW]: 'New',
        [Condition.USED]: 'Used',
    };
    return map[condition] || condition;
};

export const formatGender = (gender?: string | Gender): string => {
    if (!gender) return '';
    const map: Record<string, string> = {
        [Gender.MALE]: 'Male',
        [Gender.FEMALE]: 'Female',
        [Gender.UNISEX]: 'Unisex',
    };
    return map[gender] || gender;
};

export const formatSize = (size?: string | Size): string => {
    if (!size) return '';
    return size;
};

export const formatCategory = (category?: string | Category): string => {
    if (!category) return '';
    if (category === 'all') return 'All';

    const map: Record<string, string> = {
        [Category.CLOTHING]: 'Clothing',
        [Category.SHOES]: 'Shoes',
        [Category.ACCESSORIES]: 'Accessories',
        [Category.BOOKS_AND_GAMES]: 'Books & Games',
        [Category.COSMETICS]: 'Cosmetics',
        [Category.HOUSE_ITEMS]: 'House Items',
        [Category.KIDS]: 'Kids',
    };
    return map[category] || category;
};

export const formatDefectLevel = (level?: string | DefectLevel): string => {
    if (!level) return 'N/A';
    const map: Record<string, string> = {
        [DefectLevel.NONE]: 'None',
        [DefectLevel.MINOR]: 'Minor',
        [DefectLevel.MAJOR]: 'Major',
    };
    return map[level] || level;
};

export const formatFabricTier = (tier?: string | FabricTier): string => {
    if (!tier) return 'N/A';
    const map: Record<string, string> = {
        [FabricTier.TIER_1]: 'Tier 1',
        [FabricTier.TIER_2]: 'Tier 2',
        [FabricTier.TIER_3]: 'Tier 3',
    };
    return map[tier] || tier;
};

export const formatBrandTier = (tier?: string | BrandTier): string => {
    if (!tier) return 'N/A';
    const map: Record<string, string> = {
        [BrandTier.A]: 'Tier A',
        [BrandTier.B]: 'Tier B',
        [BrandTier.C]: 'Tier C',
    };
    return map[tier] || tier;
};

export const formatProductState = (state?: string | ProductState): string => {
    if (!state) return 'N/A';
    const map: Record<string, string> = {
        [ProductState.UNGRADED]: 'Ungraded',
        [ProductState.GRADED]: 'Graded',
        [ProductState.SWAPPED]: 'Swapped',
        [ProductState.INSTORAGE]: 'In Storage',
        [ProductState.LISTEDFORSALE]: 'Listed For Sale',
    };
    return map[state] || state;
};

export const formatStatus = (status?: string | Status): string => {
    if (!status) return 'N/A';
    const map: Record<string, string> = {
        [Status.IN_STOCK]: 'In Stock',
        [Status.SOLD]: 'Sold',
    };
    return map[status] || status;
};
