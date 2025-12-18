import { useEffect, useState } from "react";
import { getWalletPointsById } from "@/src/services/wallet";
import {useAuth} from "@/src/components/AuthProvider";

export const useWalletPoints = () => {
    const { customer } = useAuth();
    const [points, setPoints] = useState<number | null>(null);
    const [loading, setLoading] = useState(false);
    console.log(customer)

    useEffect(() => {
        if (!customer?.wallet.walletNumber) {
            setPoints(null);
            return;
        }

        const fetchPoints = async () => {
            setLoading(true);
            try {
                const data: number = await getWalletPointsById(customer?.wallet.walletNumber);
                setPoints(data);
            } finally {
                setLoading(false);
            }
        };

        fetchPoints().then();
        console.log(fetchPoints())
    }, [customer?.wallet.walletNumber]);

    return { points, loading };
};
