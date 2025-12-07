import { useEffect, useState } from "react";
import { getTokenFromStorage } from '@/src/services/api';
import { getWalletPointsForLoggedInCustomer } from "@/src/services/wallet";
import {useAuth} from "@/src/hooks/useAuth";



export const useWalletPoints = () => {
    const { token } = useAuth();
    const [points, setPoints] = useState<number | null>(null);

    useEffect(() => {
        // Als niet ingelogd: punten op null zetten en interval niet starten
        if (!token) {
            setPoints(null);
            return;
        }

        const fetchPoints = async () => {
            try {
                const response = await getWalletPointsForLoggedInCustomer();
                setPoints(response);
                console.log("Fetched points:", response);
            } catch (err) {
                console.error("Failed to fetch points:", err);
                setPoints(null);
            }
        };

        // Direct fetch
        fetchPoints();

        // Interval starten
        const interval = setInterval(fetchPoints, 2000);

        // Cleanup: stopt interval bij unmount of als token verandert (bijv. uitloggen)
        return () => clearInterval(interval);
    }, [token]);

    return { points };
};
