import { dummyActivityItems} from "@/src/data/dummyActivityItems";
import { IActivityItem } from "@/src/types/activityItem";

//TODO: Make a call to the API to retrieve the activity history from the backend.
export async function getActivityHistory(): Promise<IActivityItem[]> {
    return dummyActivityItems;
}