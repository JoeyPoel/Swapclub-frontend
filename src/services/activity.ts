import api from "@/src/services/api";
import { IActivityItem } from "@/src/types/activityItem";
import { AxiosResponse } from "axios";
import {getCustomer} from "@/src/services/login";

/**
 * Fetches the activity history for the current user.
 * @return most recent activity items first.
 * @author Rowen Zaal.
 */
export async function getPointActivityByWalletId(pageNumber: number, PAGE_SIZE: number): Promise<IActivityItem[]> {
    //TODO: Retrieve walletNumber by logged in user.
    const customer = await getCustomer();
    const walletNumber: string = customer.walletNumber;
    const response: AxiosResponse<IActivityItem[]> = await api.get<IActivityItem[]>(`/wallet/pointActivity`, {
        params: { walletNumber: walletNumber }
    });

    return response.data.map((item: IActivityItem) => ({
        ...item,
        timestamp: new Date(item.timestamp),
    }));
} 