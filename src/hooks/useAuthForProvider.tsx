import { useEffect, useState, useCallback } from "react";
import {getTokenFromStorage} from "@/src/services/api";
export const useAuthForProvider = () => {
    const [token, setToken] = useState<string | null>(null);
    const [loaded, setLoaded] = useState(false);

    const loadToken = useCallback(async () => {
        const storedToken = await getTokenFromStorage();
        setToken(storedToken);
        setLoaded(true);
    }, []);

    useEffect(() => {
        loadToken();
    }, [loadToken]);


    return {
        token,
        isLoggedIn: !!token,
        refreshAuth: loadToken,
        loaded,
    };
};
