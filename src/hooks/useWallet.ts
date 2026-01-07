import {useAuth} from "@/src/components/AuthProvider";
import {useCallback, useEffect, useState} from "react";
import {WalletStats} from "@/src/types/walletStats";
import {getWalletStatsById} from "@/src/services/wallet";
import {DEFAULT_WALLET_STATS} from "@/src/utils/constants/walletStats";

export const useWallet = () => {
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