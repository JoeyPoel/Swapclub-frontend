import { useEffect, useState } from "react";
import { getWalletPointsById } from "@/src/services/wallet";

export function useWalletPoints(walletId: string) {
    const [points, setPoints] = useState<number | null>(null);
    const [error, setError] = useState<Error | null>(null);

    const loadPoints = async () => {
        try {

            const value = await getWalletPointsById(walletId);
            setPoints(value);
            setError(null);
        } catch (err: any) {
            setError(err);
        }
    };

    useEffect(() => {
        loadPoints();
    }, [walletId]);

    return { points, error, refresh: loadPoints };
}
