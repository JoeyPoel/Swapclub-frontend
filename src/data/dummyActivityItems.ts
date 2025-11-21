import {IActivityItem} from "@/src/types/activityItem";

//TODO: A catalog item may be related to an activity item later.
export const dummyActivityItems: IActivityItem[] = Array.from({ length: 50 }).map((_, i) => {
    const now = new Date();

    const timestamp = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);

    const points = i % 3 === 0 ? 50 : i % 5 === 0 ? -30 : 20;
    const title =
        i % 3 === 0
            ? `Attendance bonus - Event #${i + 1}`
            : i % 5 === 0
                ? `Claimed item #${i + 1}`
                : `Contributed to event #${i + 1}`;

    return {
        id: `activity-${i + 1}`,
        title,
        points,
        timestamp,
    } as IActivityItem;
});