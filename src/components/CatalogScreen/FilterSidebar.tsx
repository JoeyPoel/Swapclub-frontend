import { useTheme } from '@/src/theme/ThemeContext';
import { Condition, Gender, Size } from "@/src/types/enums";
import { formatCondition, formatGender, formatSize } from '@/src/utils/formatters';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Animated, Dimensions, Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');
const SIDEBAR_WIDTH = width * 0.75;

// ... imports

interface FilterSidebarProps {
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
        sortBy?: string;
        sortOrder?: 'asc' | 'desc';
    };
    onApply: (filters: any) => void;
    onClear: () => void;
    selectedCategory?: string;
}

interface AccordionSectionProps {
    title: string;
    expanded: boolean;
    onToggle: () => void;
    children: React.ReactNode;
    selectedValue?: string;
}

const AccordionSection: React.FC<AccordionSectionProps> = ({ title, expanded, onToggle, children, selectedValue }) => {
    const { theme } = useTheme();
    return (
        <View style={{ borderBottomWidth: 1, borderBottomColor: theme.colors.dropdownBorder }}>
            <TouchableOpacity onPress={onToggle} style={styles.accordionHeader}>
                <Text style={[styles.accordionTitle, { color: theme.colors.text }]}>{title.toUpperCase()}</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    {selectedValue && (
                        <Text style={[styles.optionText, { color: theme.colors.lightText, marginRight: 8 }]}>
                            {selectedValue !== 'All' ? selectedValue : 'All'}
                        </Text>
                    )}
                    <Ionicons name={expanded ? "chevron-up" : "chevron-down"} size={20} color={theme.colors.text} />
                </View>
            </TouchableOpacity>
            {expanded && <View style={styles.accordionContent}>{children}</View>}
        </View>
    );
};

import { useFilterSidebar } from '@/src/hooks/useFilterSidebar';


export const FilterSidebar: React.FC<FilterSidebarProps> = ({ visible, onClose, currentFilters, onApply, onClear, selectedCategory }) => {
    const { theme } = useTheme();

    const {
        slideAnim,
        localFilters,
        expandedSections,
        handleClose,
        toggleSection,
        updateFilter,
        updateSort,
        toggleFilterItem,
        availableColors,
        availableBrands,
        availableSubCategories
    } = useFilterSidebar({ visible, onClose, currentFilters, selectedCategory });

    const [brandSearchQuery, setBrandSearchQuery] = useState('');

    const filteredBrands = availableBrands.filter(brand =>
        brand.toLowerCase().includes(brandSearchQuery.toLowerCase())
    );

    const FilterOption = ({ label, selected, onPress, colorCode }: { label: string, selected: boolean, onPress: () => void, colorCode?: string }) => (
        <TouchableOpacity style={styles.optionRow} onPress={onPress}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                {colorCode && (
                    <View style={{
                        width: 20,
                        height: 20,
                        borderRadius: 10,
                        backgroundColor: colorCode,
                        marginRight: 10,
                        borderWidth: 1,
                        borderColor: theme.colors.dropdownBorder
                    }} />
                )}
                <Text style={[styles.optionText, { color: theme.colors.text, fontWeight: selected ? 'bold' : 'normal' }]}>{label}</Text>
            </View>
            {selected && <Ionicons name="checkbox" size={20} color={theme.colors.text} />}
            {!selected && <Ionicons name="square-outline" size={20} color={theme.colors.text} />}
        </TouchableOpacity>
    );

    const RadioOption = ({ label, selected, onPress }: { label: string, selected: boolean, onPress: () => void }) => (
        <TouchableOpacity style={styles.optionRow} onPress={onPress}>
            <Text style={[styles.optionText, { color: theme.colors.text, fontWeight: selected ? 'bold' : 'normal' }]}>{label}</Text>
            {selected && <Ionicons name="checkmark" size={20} color={theme.colors.text} />}
        </TouchableOpacity>
    );

    return (
        <Modal transparent visible={visible} onRequestClose={handleClose} animationType="none">
            <View style={styles.overlay}>
                <TouchableOpacity style={styles.backdrop} onPress={handleClose} activeOpacity={1} />

                <Animated.View style={[
                    styles.sidebar,
                    {
                        backgroundColor: theme.colors.background,
                        transform: [{ translateX: slideAnim }]
                    }
                ]}>
                    <View style={styles.header}>
                        <Text style={[styles.headerTitle, { color: theme.colors.text }]}>Filters</Text>
                        <TouchableOpacity onPress={handleClose}>
                            <Ionicons name="close" size={24} color={theme.colors.text} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView style={styles.content}>
                        {/* SUB CATEGORY */}
                        {availableSubCategories.length > 0 && (
                            <AccordionSection
                                title="Sub Categories"
                                expanded={expandedSections.subCategory}
                                onToggle={() => toggleSection('subCategory')}
                                selectedValue={localFilters.subCategories?.length ? `${localFilters.subCategories.length} selected` : 'All'}
                            >
                                {availableSubCategories.map(sub => (
                                    <FilterOption
                                        key={sub}
                                        label={sub}
                                        selected={localFilters.subCategories?.includes(sub) || false}
                                        onPress={() => toggleFilterItem('subCategories', sub)}
                                    />
                                ))}
                            </AccordionSection>
                        )}

                        {/* BRAND */}
                        <AccordionSection
                            title="Brand"
                            expanded={expandedSections.brand}
                            onToggle={() => toggleSection('brand')}
                            selectedValue={localFilters.brands?.length ? `${localFilters.brands.length} selected` : 'All'}
                        >
                            <View style={{ paddingHorizontal: 20, paddingVertical: 10 }}>
                                <TextInput
                                    style={{
                                        borderWidth: 1,
                                        borderColor: theme.colors.dropdownBorder,
                                        borderRadius: 8,
                                        padding: 10,
                                        color: theme.colors.text,
                                        backgroundColor: theme.colors.cardBackground
                                    }}
                                    placeholder="Search brands..."
                                    placeholderTextColor={theme.colors.lightText}
                                    value={brandSearchQuery}
                                    onChangeText={setBrandSearchQuery}
                                />
                            </View>

                            {availableBrands.length === 0 ? (
                                <Text style={{ padding: 20, color: theme.colors.lightText }}>Loading brands...</Text>
                            ) : filteredBrands.length === 0 ? (
                                <Text style={{ padding: 20, color: theme.colors.lightText }}>No brands found</Text>
                            ) : (
                                filteredBrands.map(brand => (
                                    <FilterOption
                                        key={brand}
                                        label={brand}
                                        selected={localFilters.brands?.includes(brand) || false}
                                        onPress={() => toggleFilterItem('brands', brand)}
                                    />
                                ))
                            )}
                        </AccordionSection>

                        {/* COLOR */}
                        <AccordionSection
                            title="Color"
                            expanded={expandedSections.color}
                            onToggle={() => toggleSection('color')}
                            selectedValue={localFilters.colors?.length ? `${localFilters.colors.length} selected` : 'All'}
                        >
                            {availableColors.length === 0 ? (
                                <Text style={{ padding: 20, color: theme.colors.lightText }}>Loading colors...</Text>
                            ) : (
                                availableColors.map(color => (
                                    <FilterOption
                                        key={color.name}
                                        label={color.name}
                                        colorCode={color.colorCode}
                                        selected={localFilters.colors?.includes(color.name) || false}
                                        onPress={() => toggleFilterItem('colors', color.name)}
                                    />
                                ))
                            )}
                        </AccordionSection>

                        {/* GENDER */}
                        <AccordionSection
                            title="Gender"
                            expanded={expandedSections.gender}
                            onToggle={() => toggleSection('gender')}
                            selectedValue={localFilters.gender === 'All' ? 'All' : formatGender(localFilters.gender as Gender)}
                        >
                            <RadioOption label="All" selected={localFilters.gender === 'All'} onPress={() => updateFilter('gender', 'All')} />
                            <RadioOption label={formatGender(Gender.MALE)} selected={localFilters.gender === Gender.MALE} onPress={() => updateFilter('gender', Gender.MALE)} />
                            <RadioOption label={formatGender(Gender.FEMALE)} selected={localFilters.gender === Gender.FEMALE} onPress={() => updateFilter('gender', Gender.FEMALE)} />
                            <RadioOption label={formatGender(Gender.UNISEX)} selected={localFilters.gender === Gender.UNISEX} onPress={() => updateFilter('gender', Gender.UNISEX)} />
                        </AccordionSection>

                        {/* SIZE */}
                        <AccordionSection
                            title="Size"
                            expanded={expandedSections.size}
                            onToggle={() => toggleSection('size')}
                            selectedValue={localFilters.size === 'All' ? 'All' : formatSize(localFilters.size as Size)}
                        >
                            <RadioOption label="All" selected={localFilters.size === 'All'} onPress={() => updateFilter('size', 'All')} />
                            <RadioOption label={formatSize(Size.S)} selected={localFilters.size === Size.S} onPress={() => updateFilter('size', Size.S)} />
                            <RadioOption label={formatSize(Size.M)} selected={localFilters.size === Size.M} onPress={() => updateFilter('size', Size.M)} />
                            <RadioOption label={formatSize(Size.L)} selected={localFilters.size === Size.L} onPress={() => updateFilter('size', Size.L)} />
                        </AccordionSection>

                        {/* PRICE */}
                        <AccordionSection
                            title="Price"
                            expanded={expandedSections.price}
                            onToggle={() => toggleSection('price')}
                            selectedValue={
                                localFilters.minPrice && localFilters.maxPrice
                                    ? `${localFilters.minPrice} - ${localFilters.maxPrice}`
                                    : localFilters.minPrice
                                        ? `Min ${localFilters.minPrice}`
                                        : localFilters.maxPrice
                                            ? `Max ${localFilters.maxPrice}`
                                            : 'All'
                            }
                        >
                            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 10 }}>
                                <View style={{ flex: 1, marginRight: 10 }}>
                                    <Text style={{ marginBottom: 5, color: theme.colors.text }}>Min Points</Text>
                                    <TextInput
                                        style={{
                                            borderWidth: 1,
                                            borderColor: theme.colors.dropdownBorder,
                                            borderRadius: 8,
                                            padding: 10,
                                            color: theme.colors.text,
                                            backgroundColor: theme.colors.cardBackground
                                        }}
                                        placeholder="Min"
                                        placeholderTextColor={theme.colors.lightText}
                                        keyboardType="numeric"
                                        value={localFilters.minPrice}
                                        onChangeText={(text) => updateFilter('minPrice', text)}
                                    />
                                </View>
                                <View style={{ flex: 1, marginLeft: 10 }}>
                                    <Text style={{ marginBottom: 5, color: theme.colors.text }}>Max Points</Text>
                                    <TextInput
                                        style={{
                                            borderWidth: 1,
                                            borderColor: theme.colors.dropdownBorder,
                                            borderRadius: 8,
                                            padding: 10,
                                            color: theme.colors.text,
                                            backgroundColor: theme.colors.cardBackground
                                        }}
                                        placeholder="Max"
                                        placeholderTextColor={theme.colors.lightText}
                                        keyboardType="numeric"
                                        value={localFilters.maxPrice}
                                        onChangeText={(text) => updateFilter('maxPrice', text)}
                                    />
                                </View>
                            </View>
                        </AccordionSection>

                        {/* CONDITION */}
                        <AccordionSection
                            title="Condition"
                            expanded={expandedSections.condition}
                            onToggle={() => toggleSection('condition')}
                            selectedValue={localFilters.condition === 'All' ? 'All' : formatCondition(localFilters.condition as Condition)}
                        >
                            <RadioOption label="All" selected={localFilters.condition === 'All'} onPress={() => updateFilter('condition', 'All')} />
                            <RadioOption label={formatCondition(Condition.NEW)} selected={localFilters.condition === Condition.NEW} onPress={() => updateFilter('condition', Condition.NEW)} />
                            <RadioOption label={formatCondition(Condition.LIKE_NEW)} selected={localFilters.condition === Condition.LIKE_NEW} onPress={() => updateFilter('condition', Condition.LIKE_NEW)} />
                            <RadioOption label={formatCondition(Condition.USED)} selected={localFilters.condition === Condition.USED} onPress={() => updateFilter('condition', Condition.USED)} />
                        </AccordionSection>

                        <AccordionSection
                            title="Sort By"
                            expanded={expandedSections.sort}
                            onToggle={() => toggleSection('sort')}
                            selectedValue={(() => {
                                if (!localFilters.sortBy) return 'Recommended';
                                if (localFilters.sortBy === 'createdAt') return localFilters.sortOrder === 'desc' ? 'Newest' : 'Oldest';
                                if (localFilters.sortBy === 'price') return localFilters.sortOrder === 'asc' ? 'Price: Low to High' : 'Price: High to Low';
                                return '';
                            })()}
                        >
                            <RadioOption
                                label="Recommended"
                                selected={!localFilters.sortBy}
                                onPress={() => updateSort(undefined, undefined)}
                            />
                            <RadioOption
                                label="Newest"
                                selected={localFilters.sortBy === 'createdAt' && localFilters.sortOrder === 'desc'}
                                onPress={() => updateSort('createdAt', 'desc')}
                            />
                            <RadioOption
                                label="Oldest"
                                selected={localFilters.sortBy === 'createdAt' && localFilters.sortOrder === 'asc'}
                                onPress={() => updateSort('createdAt', 'asc')}
                            />
                            <RadioOption
                                label="Price: Low to High"
                                selected={localFilters.sortBy === 'price' && localFilters.sortOrder === 'asc'}
                                onPress={() => updateSort('price', 'asc')}
                            />
                            <RadioOption
                                label="Price: High to Low"
                                selected={localFilters.sortBy === 'price' && localFilters.sortOrder === 'desc'}
                                onPress={() => updateSort('price', 'desc')}
                            />
                        </AccordionSection>
                    </ScrollView>

                    <View style={[styles.footer, { borderTopColor: theme.colors.dropdownBorder }]}>
                        <TouchableOpacity
                            style={[styles.applyButton, { backgroundColor: theme.colors.text }]}
                            onPress={() => {
                                onApply(localFilters);
                                handleClose();
                            }}
                        >
                            <Text style={[styles.applyButtonText, { color: theme.colors.background }]}>Show Articles</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.clearButton} onPress={onClear}>
                            <Text style={[styles.clearButtonText, { color: theme.colors.lightText }]}>Clear Filters</Text>
                        </TouchableOpacity>
                    </View>
                </Animated.View>
            </View>
        </Modal >
    );
};

const styles = StyleSheet.create({
    overlay: { flex: 1, flexDirection: 'row' },
    backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)' },
    sidebar: { width: SIDEBAR_WIDTH, height: '100%', position: 'absolute', right: 0, top: 0, bottom: 0, shadowColor: "#000", shadowOffset: { width: -2, height: 0 }, shadowOpacity: 0.25, shadowRadius: 3.84, elevation: 5 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingTop: 50 },
    headerTitle: { fontSize: 16, fontWeight: 'bold' },
    content: { flex: 1 },
    accordionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 15, paddingHorizontal: 20 },
    accordionTitle: { fontSize: 14, fontWeight: '600' },
    accordionContent: { paddingBottom: 10 },
    optionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 20 },
    optionText: { fontSize: 14 },
    footer: { padding: 20, borderTopWidth: 1 },
    applyButton: { padding: 15, alignItems: 'center', marginBottom: 10 },
    applyButtonText: { fontWeight: 'bold', fontSize: 14 },
    clearButton: { padding: 15, alignItems: 'center', borderWidth: 1, borderColor: '#ccc' },
    clearButtonText: { fontSize: 12, fontWeight: '600' }
});
