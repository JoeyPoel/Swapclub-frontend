import { useEffect, useState } from "react";
import { getTokenFromStorage } from '@/src/services/api';
import { getWalletPointsForLoggedInCustomer } from "@/src/services/wallet";


export const useWalletPoints = () => {
    const [points, setPoints] = useState<number | null>(null);

    useEffect(() => {
        const fetchPoints = async () => {
            try {
                const token = await getTokenFromStorage();
                console.log("Token before API call:", token);
                const response = await getWalletPointsForLoggedInCustomer(); // backend haalt id uit JWT
                setPoints(response);
            } catch (err) {
                console.error("Failed to load wallet points:", err);
            }
        };

        fetchPoints();
    }, []);

    return { points };
};
