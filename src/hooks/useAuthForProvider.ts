import {useEffect, useState, useCallback} from "react";
import {getTokenFromStorage} from "@/src/services/api";
import {getCustomer} from "@/src/services/login";
import {Me, Customer} from "@/src/types/customer";
import {getMe} from "@/src/services/auth";
import {Platform} from "react-native";
import * as SecureStore from "expo-secure-store";

export const useAuthForProvider = () => {
    const [token, setToken] = useState<string | null>(null);
    const [me, setMe] = useState<Me | null>(null);
    const [customer, setCustomer] = useState<Customer | null>(null);
    const [loaded, setLoaded] = useState(false);

    /**
     * When it finds a value in the storage, it tries to retrieve the current JWT data.
     * With a valid JWT, it tries to retrieve the current logged in customer.
     * @author Kerim Yildizeli & Rowen Zaal.
     */
    const loadAuth = useCallback(async () => {
        setLoaded(false);

        try {
            const storedToken: string | null = await getTokenFromStorage();
            setToken(storedToken);

            if (!storedToken) {
                resetAuth();
                return;
            }

            const meResponse: Me | null = await getMe();

            if (!meResponse) {
                resetAuth();
                return;
            }

            setMe(meResponse);

            if (meResponse.type === "customer") {
                setCustomer(await getCustomer());
            }
        }
        finally {
            setLoaded(true);
        }

    }, []);

    const resetAuth = (): void => {
        setMe(null);
        setCustomer(null);
    };

    const logout = async () => {
        setMe(null);
        setCustomer(null);
        setToken(null);

        if (Platform.OS === 'web') {
            localStorage.removeItem("authToken");
        } else {
            await SecureStore.deleteItemAsync("authToken");
        }
    };

    useEffect((): void => {
        loadAuth().then();
    }, [loadAuth]);

    return {
        token,
        me,
        customer,
        isLoggedIn: !!me && me.type === "customer",
        refreshAuth: loadAuth,
        logout,
        loaded,
    };
};
