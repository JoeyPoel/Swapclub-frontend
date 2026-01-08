import api from '@/src/services/api'
import {AxiosResponse} from "axios";
import {WalletStats} from "@/src/types/walletStats";

/**
 * Retrieves current wallet points.
 * @param walletNumber is the unique id of the wallet for which the points should be retrieved.
 * @author Kerim Yildizeli & Rowen Zaal.
 */
export const getWalletPointsById = async (walletNumber: string): Promise<number> => {
    const response: AxiosResponse = await api.get<number>(`/wallet/${walletNumber}/points`);
    return response.data.points;
}

/**
 * Retrieves the wallet stats.
 * @param walletNumber is the unique id of the wallet for which the stats should be retrieved.
 * @author Rowen Zaal.
 */
export const getWalletStatsById = async (walletNumber: string): Promise<WalletStats> => {
    const response: AxiosResponse<WalletStats> = await api.get<WalletStats>(`/wallet/stats`, {
        params: { walletNumber: walletNumber }
    });

    return response.data;
}