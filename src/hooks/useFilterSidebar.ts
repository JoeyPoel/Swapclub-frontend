import { ColorOption, getBrands, getColors, getSubCategories } from "@/src/services/catalog";
import { Condition, Gender, Size } from "@/src/types/enums";
import { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

interface UseFilterSidebarProps {
    visible: boolean;
    onClose: () => void;
    currentFilters: {
        gender: Gender | 'All';
        size: Size | 'All';
        condition: Condition | 'All';
        colors?: string[];
        brands?: string[];
        subCategories?: string[];
        minPrice?: string;
        maxPrice?: string;
    };
    selectedCategory?: string;
}

export const useFilterSidebar = ({ visible, onClose, currentFilters, selectedCategory }: UseFilterSidebarProps) => {
    const slideAnim = useRef(new Animated.Value(width)).current;
    const [localFilters, setLocalFilters] = useState(currentFilters);
    const [expandedSections, setExpandedSections] = useState<{ [key: string]: boolean }>({
        color: false,
        brand: false,
        subCategory: false,
        gender: false,
        size: false,
        price: false,
        condition: false,
        sort: false
    });

    const [availableColors, setAvailableColors] = useState<ColorOption[]>([]);
    const [availableBrands, setAvailableBrands] = useState<string[]>([]);
    const [availableSubCategories, setAvailableSubCategories] = useState<string[]>([]);

    useEffect(() => {
        if (visible) {
            setLocalFilters(currentFilters);
            setExpandedSections({
                color: false,
                brand: false,
                subCategory: false,
                gender: false,
                size: false,
                price: false,
                condition: false,
                sort: false
            });

            // Fetch available options
            const fetchOptions = async () => {
                try {
                    const [colors, brands] = await Promise.all([getColors(), getBrands()]);
                    setAvailableColors(colors);
                    setAvailableBrands(brands.sort((a, b) => a.localeCompare(b)));

                    if (selectedCategory && selectedCategory !== 'all') {
                        const subs = await getSubCategories(selectedCategory);
                        setAvailableSubCategories(subs);
                    } else {
                        setAvailableSubCategories([]);
                    }
                } catch (error) {
                    console.error("Failed to fetch filter options", error);
                }
            };
            fetchOptions();

            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 300,
                useNativeDriver: true,
            }).start();
        } else {
            Animated.timing(slideAnim, {
                toValue: width,
                duration: 300,
                useNativeDriver: true,
            }).start();
        }
    }, [visible, currentFilters, selectedCategory]);

    const handleClose = () => {
        Animated.timing(slideAnim, {
            toValue: width,
            duration: 300,
            useNativeDriver: true,
        }).start(() => onClose());
    };

    const toggleSection = (section: string) => {
        setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
    };

    const updateFilter = (key: string, value: any) => {
        setLocalFilters(prev => ({ ...prev, [key]: value }));
    };

    const toggleFilterItem = (key: 'colors' | 'brands' | 'subCategories', value: string) => {
        setLocalFilters(prev => {
            const list = prev[key] || [];
            if (list.includes(value)) {
                return { ...prev, [key]: list.filter(item => item !== value) };
            } else {
                return { ...prev, [key]: [...list, value] };
            }
        });
    };

    return {
        slideAnim,
        localFilters,
        expandedSections,
        handleClose,
        toggleSection,
        updateFilter,
        toggleFilterItem,
        availableColors,
        availableBrands,
        availableSubCategories
    };
};
