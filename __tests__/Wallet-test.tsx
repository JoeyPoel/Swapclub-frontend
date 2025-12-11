import React from "react";
import { render } from "@testing-library/react-native";

jest.mock("@/src/hooks/useAuthForProvider", () => ({
    useAuthForProvider: () => ({
        token: "fake-token",
        isLoggedIn: true,
        loaded: true,
        refreshAuth: jest.fn(),
    }),
}));

jest.mock("@/src/hooks/useWalletPoints", () => ({
    useWalletPoints: jest.fn(),
}));

jest.mock("@/src/services/wallet", () => ({
    getWalletPointsForLoggedInCustomer: jest.fn(),
}));

jest.mock("@/src/theme/ThemeContext", () => ({
    useTheme: () => ({
        theme: {
            colors: {
                text: "#000",
                background: "#fff",
                cardBackground: "#eee",
                dropdownBorder: "#ccc",
                pointsBackground: "#FFD700",
            },
        },
    }),
}));

import Wallet from "@/src/components/Wallet";

describe("Wallet", () => {
    const { useWalletPoints } = require("@/src/hooks/useWalletPoints");

    test("renders points", () => {
        useWalletPoints.mockReturnValue({ points: 200 });

        const { getByText } = render(<Wallet />);
        expect(getByText("200")).toBeTruthy();
    });

    test("renders loading state", () => {
        useWalletPoints.mockReturnValue({ points: null });

        const { getByText } = render(<Wallet />);
        expect(getByText("Loading...")).toBeTruthy();
    });
});
