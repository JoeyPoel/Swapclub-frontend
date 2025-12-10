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
        color?: string | 'All';
        minPrice?: string;
        maxPrice?: string;
    };
}

export const useFilterSidebar = ({ visible, onClose, currentFilters }: UseFilterSidebarProps) => {
    const slideAnim = useRef(new Animated.Value(width)).current;
    const [localFilters, setLocalFilters] = useState(currentFilters);
    const [expandedSections, setExpandedSections] = useState<{ [key: string]: boolean }>({
        color: false,
        gender: false,
        size: false,
        price: false,
        condition: false,
        sort: false
    });

    useEffect(() => {
        if (visible) {
            setLocalFilters(currentFilters);
            setExpandedSections({
                color: false,
                gender: false,
                size: false,
                price: false,
                condition: false,
                sort: false
            });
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
    }, [visible, currentFilters]);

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

    return {
        slideAnim,
        localFilters,
        expandedSections,
        handleClose,
        toggleSection,
        updateFilter
    };
};
