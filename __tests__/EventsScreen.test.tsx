import React from 'react';
import { render, waitFor } from '@testing-library/react-native';
import EventsScreen from '../app/(tabs)/events';
import { IEvent } from '@/src/types/event';

// 1. Mock icons so it does not trigger internal state updates
jest.mock('@expo/vector-icons', () => {
    const React = require('react');
    const { Text } = require('react-native');

    return {
        Ionicons: (props: any) => <Text testID="icon-mock">{props.name}</Text>,
    };
});

// 2. Mock theme so that useTheme does not break during testing
jest.mock('@/src/theme/ThemeContext', () => ({
    useTheme: () => ({
        theme: {
            colors: {
                background: '#ffffff',
                cardBackground: '#ffffff',
                dropdownBorder: '#cccccc',
                text: '#000000',
                secondary: '#666666',
                dateMonth: '#666666',
                primary: '#0000ff',
            },
        },
    }),
}));

// 3. Mock getAllEvents service
const mockGetAllEvents = jest.fn();

jest.mock('@/src/services/events', () => ({
    getAllEvents: () => mockGetAllEvents(),
}));

describe('EventsScreen', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    it('renders events returned by the API', async () => {
        // Arrange
        const mockEvents: IEvent[] = [
            {
                id: '1',
                title: 'Frontend Test Event',
                description: 'desc',
                startTime: new Date('2025-01-01T10:00:00.000Z').toISOString(),
                endTime: new Date('2025-01-01T11:00:00.000Z').toISOString(),
                location: 'Amsterdam',
                imageUrl: 'https://example.com/event.jpg',
            },
        ];

        mockGetAllEvents.mockResolvedValueOnce(mockEvents);

        // Act
        const { getByText } = render(<EventsScreen />);

        await waitFor(() => {
            expect(getByText('Events')).toBeTruthy();
            expect(getByText('Frontend Test Event')).toBeTruthy();
            expect(getByText('Amsterdam')).toBeTruthy();
        });

        expect(mockGetAllEvents).toHaveBeenCalledTimes(1);
    });

    it('shows the empty state when no events are returned', async () => {
        // Arrange
        mockGetAllEvents.mockResolvedValueOnce([]);

        const { getByText } = render(<EventsScreen />);

        // Act + Assert
        await waitFor(() => {
            expect(getByText('No upcoming events yet')).toBeTruthy();
            expect(
                getByText('Check back later to see new events you can join.'),
            ).toBeTruthy();
        });

        expect(mockGetAllEvents).toHaveBeenCalledTimes(1);
    });
});
