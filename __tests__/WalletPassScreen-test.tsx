import {render, screen} from "@testing-library/react-native";
import React from "react";
import WalletPassScreen from "@/app/wallet-pass";
import {useAuth} from "@/src/components/AuthProvider";
import {router} from "expo-router";

/**
 * This mock is used for authentication.
 */
jest.mock('@/src/components/AuthProvider', () => ({
    useAuth: jest.fn(),
}));

/**
 * This mock is used for redirecting to "/login" when a user is not authenticated.
 */
jest.mock('expo-router', () => ({
    router: {
        push: jest.fn(),
    },
}));

/**
 * This mock is used for replacing the QR code with a <Text> element, for testing purposes.
 */
jest.mock('react-native-qrcode-svg', () => {
    const { Text } = require('react-native');

    return ({ value, testID }: { value: string; testID?: string }) => (
        <Text testID={testID}>{value}</Text>
    );
});

// ARRANGE
const mockAuthState = (overrides = {}) => {
    (useAuth as jest.Mock).mockReturnValue({
        loaded: true,
        isLoggedIn: true,
        customer: {
            customerName: 'John Doe',
            dateCreated: '2025-12-17T19:45:09.512Z',
            wallet: {
                walletNumber: '1a2b3c4d',
                points: 250,
            },
        },
        ...overrides,
    });
}

describe('WalletPassScreen', () => {
    afterEach(() => {
        jest.clearAllMocks();
    })

    describe('authentication states', () => {
        it('shows loading indicator when auth is not loaded', () => {
            // ARRANGE
            (useAuth as jest.Mock).mockReturnValue({
                loaded: false,
                isLoggedIn: false,
                customer: null,
            });

            // ACT
            render(<WalletPassScreen />);

            // ASSERT
            expect(screen.getByTestId('loading')).toBeTruthy();
        });

        it('redirects to login when user is not logged in', () => {
            // ARRANGE
            (useAuth as jest.Mock).mockReturnValue({
                loaded: true,
                isLoggedIn: false,
                customer: null,
            });

            // ACT
            render(<WalletPassScreen />);

            // ASSERT
            expect(router.push).toHaveBeenCalledWith('/login');
            expect(screen.getByText('You must be logged in')).toBeTruthy();
        });
    });

    describe("screen content tests", () => {
        beforeEach(() => {
            mockAuthState();
            // ACT
            render(<WalletPassScreen />);
        })

        it('shows page headings', () => {
            // ASSERT
            expect(screen.getByText('TheSwapClub')).toBeTruthy();
            expect(screen.getByText('Member Pass')).toBeTruthy();
        });

        it('shows customer name', () => {
            // ASSERT
            expect(screen.getByText('John Doe')).toBeTruthy();
        });

        it('derives and displays initials from customer name', () => {
            // ASSERT
            expect(screen.getByText('JD')).toBeTruthy();
        });

        it('shows wallet points balance', () => {
            // ASSERT
            expect(screen.getByText('Points Balance')).toBeTruthy();
            expect(screen.getByText('250')).toBeTruthy();
        });

        it('shows formatted member since date', () => {
            // ASSERT
            expect(screen.getByText('Member Since')).toBeTruthy();
            expect(screen.getByText('December 2025')).toBeTruthy();
        });

        it('renders QR code containing the wallet number', () => {
            // ASSERT
            expect(screen.getByText('1a2b3c4d')).toBeTruthy();
        });
    });
});