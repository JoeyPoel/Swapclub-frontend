import api from "@/src/services/api";
import { IActivityItem } from "@/src/types/activityItem";
import { AxiosResponse } from "axios";

/**
 * Fetches the activity history for the current user.
 * @return most recent activity items first.
 * @author Rowen Zaal.
 */
//TODO: Retrieve pageable items.
export async function getPointActivityByWalletId(walletNumber: string, pageNumber: number, PAGE_SIZE: number): Promise<IActivityItem[]> {
    const response: AxiosResponse<IActivityItem[]> = await api.get<IActivityItem[]>(`/wallet/pointActivity`, {
        params: { walletNumber: walletNumber }
    });

    return response.data.map((item: IActivityItem) => ({
        ...item,
        timestamp: new Date(item.timestamp),
    }));
} 