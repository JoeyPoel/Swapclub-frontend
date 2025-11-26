import api from "@/src/services/api"; // jouw axios instance
import { IActivityItem } from "@/src/types/activityItem";

/**
 * Fetches the activity history for the current user.
 * @return most recent activity items first.
 */
//TODO: Make a call to the API to retrieve the activity history from the backend.
export async function getPointActivityByWalletId(pageNumber: number, PAGE_SIZE: number) {
    try {
        //TODO: Remove hardcoded walletNumber later.
        const walletNumber: string = "5c6e96fb-96ec-4c1b-ba89-4b8f465a7b9e";
        const response = await api.get(`/wallet/pointActivity`, {
            params: { walletNumber: walletNumber }
        });

        return response.data.map((item: IActivityItem) => ({
            id: item.id,
            title: item.title,
            points: item.points,
            type: item.type,
            timestamp: new Date(item.timestamp),
        }));
    } catch (error) {
        console.error("Failed to fetch point activities:", error);
        return [];
    }
}