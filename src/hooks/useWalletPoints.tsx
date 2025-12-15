import { useEffect, useState } from "react";
import { getWalletPointsForLoggedInCustomer } from "@/src/services/wallet";
import {useAuth} from "@/src/components/AuthProvider";

export const useWalletPoints = () => {
    const { token } = useAuth();
    const [points, setPoints] = useState<number | null>(null);

    useEffect(() => {
        const fetchPoints = async () => {
            try {
                const response = await getWalletPointsForLoggedInCustomer();
                setPoints(response);
            } catch (err) {
                setPoints(null);
            }
        };

        // Direct fetch
        //fetchPoints();

        // const interval = setInterval(fetchPoints, 5000);

        // return () => clearInterval(interval);
    }, [token]);

    return { points };
};
