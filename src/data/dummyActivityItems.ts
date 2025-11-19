import {IActivityItem} from "@/src/types/activityItem";

//TODO: A catalog item may be related to an activity item later.
export const dummyActivityItems: IActivityItem[] = [
    {
        id: "1",
        title: "Attendance bonus - Sustainable Fashion Meetup",
        points: 50,
        timestamp: new Date("2025-11-12T12:00:00"),
    },
    {
        id: "2",
        title: "Claimed Floral Summer Dress",
        points: -80,
        timestamp: new Date("2025-11-17T14:30:00"),
    },
    {
        id: "3",
        title: "Items contributed at Downtown Swap",
        points: 120,
        timestamp: new Date("2025-11-19T09:00:00"),
    },
    {
        id: "4",
        title: "Claimed Joey van der Poel Jacket.",
        points: -250,
        timestamp: new Date("2025-11-19T17:26:00"),
    },
];