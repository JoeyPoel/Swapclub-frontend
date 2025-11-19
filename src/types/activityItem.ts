export interface IActivityItem {
    id: string;
    title: string;
    points: number;
    timestamp: Date;
}

export type ActivityType = "points" | "events";