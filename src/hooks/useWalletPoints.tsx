import { useEffect, useState } from "react";
import { getWalletPointsById } from "@/src/services/wallet";
import {useAuth} from "@/src/components/AuthProvider";

export const useWalletPoints = () => {
    const { customer } = useAuth();
    const [points, setPoints] = useState<number | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!customer?.walletNumber) {
            setPoints(null);
            return;
        }

        const fetchPoints = async () => {
            setLoading(true);
            try {
                const data: number = await getWalletPointsById(customer.walletNumber);
                setPoints(data);
            } finally {
                setLoading(false);
            }
        };

        fetchPoints().then();
    }, [customer?.walletNumber]);

    return { points, loading };
};
