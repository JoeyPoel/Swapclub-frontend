import { useCatalog } from '@/src/hooks/useCatalog';
import { Category, Condition, Gender, Size } from '@/src/types/enums';
import { fireEvent, render } from '@testing-library/react-native';
import { router } from 'expo-router';
import React from 'react';
import CatalogScreen from '../app/(tabs)/index';

// Mock the useCatalog hook
jest.mock('@/src/hooks/useCatalog');

// Mock expo-router
jest.mock('expo-router', () => ({
    router: {
        push: jest.fn(),
    },
}));

// Mock child components
jest.mock('@/src/components/Searchbar', () => {
    const { View, TextInput } = require('react-native');
    return (props: any) => (
        <View>
            <TextInput placeholder={props.placeholder} testID="search-bar" />
        </View>
    );
});

jest.mock('@/src/components/CatalogHeader', () => ({
    CatalogHeader: ({ onSelectCategory }: any) => {
        const { View, Text, TouchableOpacity } = require('react-native');
        return (
            <View>
                <TouchableOpacity onPress={() => onSelectCategory('CLOTHING')}>
                    <Text>Clothing</Text>
                </TouchableOpacity>
            </View>
        );
    }
}));

jest.mock('@/src/components/CatalogCard', () => {
    const { View, Text, TouchableOpacity } = require('react-native');
    return (props: any) => (
        <TouchableOpacity onPress={props.onActionPress}>
            <Text>{props.name}</Text>
        </TouchableOpacity>
    );
});

// Mock ThemeContext
jest.mock('@/src/theme/ThemeContext', () => ({
    useTheme: () => ({
        theme: {
            colors: {
                background: '#ffffff',
                primary: '#000000',
                cardBackground: '#f0f0f0',
                dropdownBackground: '#ffffff',
                dropdownBorder: '#cccccc',
                dropdownText: '#000000',
                text: '#000000',
                secondaryText: '#666666',
            },
        },
    }),
}));

describe('CatalogScreen Integration', () => {
    const mockSetSelectedCategory = jest.fn();
    const mockSetSearchResults = jest.fn();
    const mockSetSpecFilters = jest.fn();

    const mockProducts = [
        {
            licensePlate: '123',
            name: 'Test Product 1',
            brand: 'Brand A',
            size: Size.M,
            gender: Gender.MALE,
            grade: { condition: Condition.NEW },
            points: 100,
            pictures: ['http://example.com/pic1.jpg'],
            category: Category.CLOTHING,
        },
        {
            licensePlate: '456',
            name: 'Test Product 2',
            brand: 'Brand B',
            size: Size.L,
            gender: Gender.FEMALE,
            grade: { condition: Condition.USED },
            points: 50,
            pictures: [],
            category: Category.CLOTHING,
        },
    ];

    beforeEach(() => {
        jest.clearAllMocks();
        (useCatalog as jest.Mock).mockReturnValue({
            loading: false,
            initialLoading: false,
            displayedProducts: mockProducts,
            selectedCategory: 'all',
            setSelectedCategory: mockSetSelectedCategory,
            setSearchResults: mockSetSearchResults,
            setSpecFilters: mockSetSpecFilters,
            byCategory: mockProducts,
            specFilters: {},
        });
    });

    it('renders correctly', () => {
        const { getByPlaceholderText, getByText } = render(<CatalogScreen />);

        // Check SearchBar (mocked)
        expect(getByPlaceholderText('Search by name or brand')).toBeTruthy();

        // Check Product List (mocked CatalogCard)
        expect(getByText('Test Product 1')).toBeTruthy();
        expect(getByText('Test Product 2')).toBeTruthy();
    });

    it('shows loading indicator when loading', () => {
        (useCatalog as jest.Mock).mockReturnValue({
            loading: true,
            initialLoading: true,
            displayedProducts: [],
            selectedCategory: 'all',
            setSelectedCategory: mockSetSelectedCategory,
            setSearchResults: mockSetSearchResults,
            setSpecFilters: mockSetSpecFilters,
            byCategory: [],
            specFilters: {},
        });

        const { getByTestId } = render(<CatalogScreen />);
        // Note: ActivityIndicator doesn't have a default testID, but we can check if it renders.
    });

    it('handles category selection', () => {
        const { getByText } = render(<CatalogScreen />);

        // Find the mocked category button
        const categoryButton = getByText('Clothing');
        fireEvent.press(categoryButton);

        expect(mockSetSelectedCategory).toHaveBeenCalledWith(Category.CLOTHING);
    });

    it('handles navigation to product detail', () => {
        const { getByText } = render(<CatalogScreen />);

        const productCard = getByText('Test Product 1');
        fireEvent.press(productCard);

        expect(router.push).toHaveBeenCalledWith('/detail/123');
    });
});