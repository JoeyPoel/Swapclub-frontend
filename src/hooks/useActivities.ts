import {useAuth} from "@/src/components/AuthProvider";
import {useCallback, useEffect, useMemo, useState} from "react";
import {ActivityType, IActivityItem} from "@/src/types/activityItem";
import {getPointActivityByWalletId} from "@/src/services/activity";
import {EventActivity} from "@/src/types/eventActivity";


export type ActivityListItem = IActivityItem | EventActivity;

export const useActivities = (pageSize = 50) => {
    const {customer} = useAuth();
    const [items, setItems] = useState<ActivityListItem[]>([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState<ActivityType>("points");
    const walletNumber = customer?.wallet.walletNumber;

    const eventActivities = useMemo<EventActivity[]>(() => {
        if (!customer?.eventActivities) return [];

        // evt sorteren (nieuwste eerst)
        // return [...customer.eventActivities].sort(
        //     (a, b) => new Date(b.event.startTime).getTime() - new Date(a.event.endTime).getTime()
        // );
        return customer?.eventActivities;
    }, [customer?.eventActivities]);


    /**
     * Fetches a page of activity items based on the selected type (points or events).
     * TODO: Make events tab.
     * @param pageNumber is the page to be retrieved.
     * @param type "points" or "events".
     */
    const loadItems = useCallback(async (): Promise<void> => {
        if (!walletNumber) return;

        setLoading(true);
        try {
            const data: IActivityItem[] = await getPointActivityByWalletId(walletNumber, page, pageSize);
            setItems(prev => [...prev, ...data]);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, [walletNumber, page, pageSize]);

    useEffect(() => {
        setItems([]);
        setPage(1);

        if (activeTab === "events") {
            setItems(eventActivities.slice(0, pageSize));
            return;
        }

        if (activeTab === "points") {
            loadItems();
        }
    }, [activeTab, eventActivities, pageSize, loadItems]);

    /**
     * Pagination
     */
    useEffect(() => {
        if (page === 1) return;

        if (activeTab === "points") {
            loadItems();
        }

        if (activeTab === "events") {
            setItems(eventActivities.slice(0, page * pageSize));
        }
    }, [page, activeTab, eventActivities, pageSize, loadItems]);

    useEffect(() => {
        console.log("EVENT ACTIVITIES", customer?.eventActivities);
    }, [customer?.eventActivities]);

    const loadNextPage = (): void => {
        if (activeTab === "events") {
            if (items.length >= eventActivities.length) return;
        }
        setPage(prev => prev + 1);
    };

    return {
        items,
        loading,
        activeTab,
        setActiveTab,
        loadNextPage,
        hasMore:
            activeTab === "points"
                ? true
                : items.length < eventActivities.length,
    };
};