import { renderHook, act } from "@testing-library/react-native";
import {getTokenFromStorage} from "@/src/services/api";
import {useAuthForProvider} from "@/src/hooks/useAuthForProvider";
import {getMe} from "@/src/services/auth";
import {getCustomer} from "@/src/services/login";
import * as SecureStore from "expo-secure-store";

jest.mock("@/src/services/api", () => ({
    getTokenFromStorage: jest.fn(),
}));

jest.mock("@/src/services/auth", () => ({
    getMe: jest.fn(),
}));

jest.mock("@/src/services/login", () => ({
    getCustomer: jest.fn(),
}));

jest.mock("expo-secure-store", () => ({
    deleteItemAsync: jest.fn(),
}));

describe("AuthProvider hook", () => {
    it("resets auth when no token is found", async () => {
        // ARRANGE
        (getTokenFromStorage as jest.Mock).mockResolvedValue(null);

        // ACT
        const { result } = renderHook(() => useAuthForProvider());

        // ASSERT
        await act(async () => {});

        expect(result.current.loaded).toBe(true);
        expect(result.current.isLoggedIn).toBe(false);
        expect(result.current.customer).toBeNull();
    });

    it("loads customer when token and me are valid", async () => {
        // ARRANGE
        (getTokenFromStorage as jest.Mock).mockResolvedValue("token");
        (getMe as jest.Mock).mockResolvedValue({ type: "customer" });
        (getCustomer as jest.Mock).mockResolvedValue({
            customerName: "John Doe",
        });

        // ACT
        const { result } = renderHook(() => useAuthForProvider());

        // ASSERT
        await act(async () => {});

        expect(result.current.isLoggedIn).toBe(true);
        expect(result.current.customer?.customerName).toBe("John Doe");
    });

    it("resets auth when me endpoint returns null", async () => {
        // ARRANGE
        (getTokenFromStorage as jest.Mock).mockResolvedValue("token");
        (getMe as jest.Mock).mockResolvedValue(null);

        // ACT
        const { result } = renderHook(() => useAuthForProvider());

        // ASSERT
        await act(async () => {});

        expect(result.current.isLoggedIn).toBe(false);
    });

    it("clears auth and deletes token on logout", async () => {
        // ARRANGE
        (getTokenFromStorage as jest.Mock).mockResolvedValue("token");
        (getMe as jest.Mock).mockResolvedValue({ type: "customer" });
        (getCustomer as jest.Mock).mockResolvedValue({});

        const { result } = renderHook(() => useAuthForProvider());

        await act(async () => {});

        // ACT
        await act(async () => {
            await result.current.logout();
        });

        // ASSERT
        expect(result.current.isLoggedIn).toBe(false);
        expect(SecureStore.deleteItemAsync).toHaveBeenCalledWith("authToken");
    });
});


