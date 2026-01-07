import {useAuth} from "@/src/components/AuthProvider";
import {useCallback, useEffect, useState} from "react";
import {WalletStats} from "@/src/types/walletStats";
import {getWalletStatsById} from "@/src/services/wallet";

export const useWallet = () => {
    const DEFAULT_WALLET_STATS: WalletStats = {
        walletNumber: "",
        totalEarned: 0,
        totalSpent: 0,
        itemsGiven: 0,
        itemsTaken: 0
    }
    const { customer } = useAuth();
    const [ walletStats, setWalletStats ] = useState<WalletStats>(DEFAULT_WALLET_STATS);
    const [ loading, setLoading ] = useState(false);

    /**
     * Fetches the wallet statistics based on the wallet number of the customer.
     * @author Rowen Zaal.
     */
    const loadWalletStatistics = useCallback(async (): Promise<void> => {
        if (!customer?.wallet.walletNumber) return;

        setLoading(true);
        try {
            const data: WalletStats = await getWalletStatsById(customer.wallet.walletNumber);
            setWalletStats(data);
        } catch (err) {
            console.error(err);
        }
        finally {
            setLoading(false);
        }
    }, [customer?.wallet.walletNumber])

    useEffect((): void => {
        loadWalletStatistics().then();
    }, [loadWalletStatistics]);

    return {
        walletStats,
        loading,
    };
}