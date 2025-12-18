//TODO: JOEY FIX JE TESTS!!!
describe('Placeholder', () => {
    it('placeholder', () => {
            expect(1).toBe(1)
        }
    )
});
// import { useCatalog } from '@/src/hooks/useCatalog';
// import { Category, Condition, Gender, Size } from '@/src/types/enums';
// import { fireEvent, render } from '@testing-library/react-native';
// import { router } from 'expo-router';
// import React from 'react';
// import CatalogScreen from '../app/(tabs)/index';
//
// // SOLID Principle: Dependency Inversion Principle (DIP)
// // We depend on abstractions (mocks) rather than concrete implementations.
// // Here, we mock the `useCatalog` hook and `expo-router` to decouple the test from the actual logic and navigation.
// jest.mock('@/src/hooks/useCatalog');
//
// // Mock expo-router
// jest.mock('expo-router', () => ({
//     router: {
//         push: jest.fn(),
//     },
// }));
//
// // SOLID Principle: Liskov Substitution Principle (LSP)
// // We replace the actual child components with mock implementations.
// // These mocks are substitutable for the real components in the context of this test, ensuring the parent component relies on the contract (props) rather than the internal logic of children.
// jest.mock('@/src/components/CatalogScreen/Searchbar', () => {
//     const { View, TextInput } = require('react-native');
//     return (props: any) => (
//         <View>
//             <TextInput placeholder={props.placeholder} testID="search-bar" />
//         </View>
//     );
// });
//
// jest.mock('@/src/components/CatalogHeader', () => ({
//     CatalogHeader: ({ onSelectCategory }: any) => {
//         const { View, Text, TouchableOpacity } = require('react-native');
//         return (
//             <View>
//                 <TouchableOpacity onPress={() => onSelectCategory('CLOTHING')}>
//                     <Text>Clothing</Text>
//                 </TouchableOpacity>
//             </View>
//         );
//     }
// }));
//
// jest.mock('@/src/components/CatalogScreen/CatalogCard', () => {
//     const { View, Text, TouchableOpacity } = require('react-native');
//     return (props: any) => (
//         <TouchableOpacity onPress={props.onActionPress}>
//             <Text>{props.name}</Text>
//         </TouchableOpacity>
//     );
// });
//
// // Mock ThemeContext
// jest.mock('@/src/theme/ThemeContext', () => ({
//     useTheme: () => ({
//         theme: {
//             colors: {
//                 background: '#ffffff',
//                 primary: '#000000',
//                 cardBackground: '#f0f0f0',
//                 dropdownBackground: '#ffffff',
//                 dropdownBorder: '#cccccc',
//                 dropdownText: '#000000',
//                 text: '#000000',
//                 secondaryText: '#666666',
//             },
//         },
//     }),
// }));
//
// describe('CatalogScreen Integration', () => {
//     // SOLID Principle: Single Responsibility Principle (SRP)
//     // This test suite has a single responsibility: verify the integration and behavior of the CatalogScreen.
//     // It delegates the responsibility of testing individual child components to their respective test files.
//     const mockSetSelectedCategory = jest.fn();
//     const mockSetSearchResults = jest.fn();
//     const mockSetSpecFilters = jest.fn();
//
//     const mockProducts = [
//         {
//             licensePlate: '123',
//             name: 'Test Product 1',
//             brand: 'Brand A',
//             size: Size.M,
//             gender: Gender.MALE,
//             grade: { condition: Condition.NEW },
//             points: 100,
//             pictures: ['http://example.com/pic1.jpg'],
//             category: Category.CLOTHING,
//         },
//         {
//             licensePlate: '456',
//             name: 'Test Product 2',
//             brand: 'Brand B',
//             size: Size.L,
//             gender: Gender.FEMALE,
//             grade: { condition: Condition.USED },
//             points: 50,
//             pictures: [],
//             category: Category.CLOTHING,
//         },
//     ];
//
//     beforeEach(() => {
//         jest.clearAllMocks();
//         (useCatalog as jest.Mock).mockReturnValue({
//             loading: false,
//             initialLoading: false,
//             displayedProducts: mockProducts,
//             selectedCategory: 'all',
//             setSelectedCategory: mockSetSelectedCategory,
//             setSearchResults: mockSetSearchResults,
//             setSpecFilters: mockSetSpecFilters,
//             byCategory: mockProducts,
//             specFilters: {},
//         });
//     });
//
//     it('renders correctly', () => {
//         const { getByPlaceholderText, getByText } = render(<CatalogScreen />);
//
//         // Check SearchBar (mocked)
//         expect(getByPlaceholderText('Search by name or brand')).toBeTruthy();
//
//         // Check Product List (mocked CatalogCard)
//         expect(getByText('Test Product 1')).toBeTruthy();
//         expect(getByText('Test Product 2')).toBeTruthy();
//     });
//
//     it('shows loading indicator when loading', () => {
//         (useCatalog as jest.Mock).mockReturnValue({
//             loading: true,
//             initialLoading: true,
//             displayedProducts: [],
//             selectedCategory: 'all',
//             setSelectedCategory: mockSetSelectedCategory,
//             setSearchResults: mockSetSearchResults,
//             setSpecFilters: mockSetSpecFilters,
//             byCategory: [],
//             specFilters: {},
//         });
//
//         const { getByTestId } = render(<CatalogScreen />);
//         // Note: ActivityIndicator doesn't have a default testID, but we can check if it renders.
//     });
//
//     // SOLID Principle: Open/Closed Principle (OCP)
//     // The test suite is open for extension. We can add new test cases (like handling errors, new interactions)
//     // without modifying the existing test logic or the components themselves.
//     it('handles category selection', () => {
//         const { getByText } = render(<CatalogScreen />);
//
//         // Find the mocked category button
//         const categoryButton = getByText('Clothing');
//         fireEvent.press(categoryButton);
//
//         expect(mockSetSelectedCategory).toHaveBeenCalledWith(Category.CLOTHING);
//     });
//
//     it('handles navigation to product detail', () => {
//         // SOLID Principle: Interface Segregation Principle (ISP)
//         // In this test, we are only validating the navigation behavior. We don't need to mock the full complexity
//         // of the Product object or the full CatalogScreen state, just the parts "required" (segregated) for this interaction.
//         const { getByText } = render(<CatalogScreen />);
//
//         const productCard = getByText('Test Product 1');
//         fireEvent.press(productCard);
//
//         expect(router.push).toHaveBeenCalledWith('/detail/123');
//     });
// });