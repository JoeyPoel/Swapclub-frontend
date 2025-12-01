export interface IActivityItem {
    id: string;
    walletNumber: string;
    points: number;
    title: string;
    type: string;
    timestamp: Date;
}

export type ActivityType = "points" | "events";