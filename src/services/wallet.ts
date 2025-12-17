import api from '@/src/services/api'
import {AxiosResponse} from "axios";

/**
 * Retrieves current wallet points.
 * @param walletNumber is the unique id of the wallet for which the points should be retrieved.
 * @author Kerim Yildizeli & Rowen Zaal.
 */
export const getWalletPointsById = async (walletNumber: string): Promise<number> => {
    const response: AxiosResponse = await api.get<number>(`/wallet/${walletNumber}/points`);
    return response.data.points;
}