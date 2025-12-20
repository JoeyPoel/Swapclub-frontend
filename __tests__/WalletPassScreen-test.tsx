import {render, screen} from "@testing-library/react-native";
import React from "react";
import WalletPassScreen from "@/app/wallet-pass";
import {useAuth} from "@/src/components/AuthProvider";
import {router} from "expo-router";

jest.mock('@/src/components/AuthProvider', () => ({
    useAuth: jest.fn(),
}));

jest.mock('expo-router', () => ({
    router: {
        push: jest.fn(),
    },
}));

jest.mock('react-native-qrcode-svg', () => {
    const { Text } = require('react-native');

    return ({ value, testID }: { value: string; testID?: string }) => (
        <Text testID={testID}>{value}</Text>
    );
});

describe('WalletPassScreen', () => {

    afterEach(() => {
        jest.clearAllMocks();
    })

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

    it('renders wallet pass when user is logged in', () => {
        // ARRANGE
        (useAuth as jest.Mock).mockReturnValue({
            loaded: true,
            isLoggedIn: true,
            customer: {
                customerName: 'John Doe',
                dateCreated: '2025-12-17T19:45:09.512Z',
                wallet: {
                    walletNumber: 'WALLET123',
                    points: 250,
                },
            },
        });

        // ACT
        render(<WalletPassScreen />);

        // ASSERT
        expect(screen.getByText('TheSwapClub')).toBeTruthy();
        expect(screen.getByText('John Doe')).toBeTruthy();
        expect(screen.getByText('250')).toBeTruthy();
        expect(screen.getByText('Member Since')).toBeTruthy();
        expect(screen.getByText("December 2025")).toBeTruthy();
    });

    it('renders QR with customer wallet number', () => {
        // ARRANGE
        (useAuth as jest.Mock).mockReturnValue({
            loaded: true,
            isLoggedIn: true,
            customer: {
                customerName: 'John Doe',
                dateCreated: '2025-12-17T19:45:09.512Z',
                wallet: {
                    walletNumber: 'John-Wallet',
                    points: 100,
                },
            },
        });

        // ACT
        render(<WalletPassScreen />);

        // ASSERT
        expect(screen.getByText('John-Wallet')).toBeTruthy();
    });
});