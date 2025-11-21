import React from 'react';
import { render } from '@testing-library/react-native';
import { Text } from 'react-native';

/**
 * This is an example to test your components.
 */
describe('ExampleComponent', () => {
    it('renders a text component', () => {
        const { getByText } = render(<Text>Hello World!</Text>);
        expect(getByText('Hello World!')).toBeTruthy();
    });
});