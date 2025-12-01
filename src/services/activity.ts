import api, {HTTPResponse} from "@/src/services/api";
import { IActivityItem } from "@/src/types/activityItem";
import {AxiosResponse} from "axios";

/**
 * Fetches the activity history for the current user.
 * @return most recent activity items first.
 * @author Rowen Zaal.
 */
export async function getPointActivityByWalletId(pageNumber: number, PAGE_SIZE: number): Promise<IActivityItem[]> {
    //TODO: Retrieve walletNumber by logged in user.
    const walletNumber: string = "5c6e96fb-96ec-4c1b-ba89-4b8f465a7b9e";
    const response: AxiosResponse = await api.get<HTTPResponse<IActivityItem>>(`/wallet/pointActivity`, {
        params: { walletNumber: walletNumber }
    });

    return response.data.map((item: IActivityItem) => ({
        ...item,
        timestamp: new Date(item.timestamp),
    }));
}