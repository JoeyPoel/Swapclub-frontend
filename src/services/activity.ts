import { dummyActivityItems} from "@/src/data/dummyActivityItems";
import { IActivityItem } from "@/src/types/activityItem";

/**
 * Fetches the activity history for the current user.
 * @return most recent activity items first.
 */
//TODO: Make a call to the API to retrieve the activity history from the backend.
export async function getActivityHistory(pageNumber: number, PAGE_SIZE: number): Promise<IActivityItem[]> {
    return [...dummyActivityItems].sort((a: IActivityItem, b: IActivityItem): number =>
        b.timestamp.getTime() - a.timestamp.getTime()
    );
}