import {useAuth} from "@/src/components/AuthProvider";
import {useCallback, useEffect, useState} from "react";
import {ActivityType, IActivityItem} from "@/src/types/activityItem";
import {getPointActivityByWalletId} from "@/src/services/activity";

export const useActivities = (pageSize = 50) => {
    const { customer } = useAuth();
    const [items, setItems] = useState<IActivityItem[]>([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState<ActivityType>("points");

    /**
     * Fetches a page of activity items based on the selected type (points or events).
     * TODO: Make events tab.
     * @param pageNumber is the page to be retrieved.
     * @param type "points" or "events".
     */
    const loadItems = useCallback(async (): Promise<void> => {
        if (!customer?.wallet.walletNumber || activeTab !== "points") return;

        setLoading(true);
        try {
            const data: IActivityItem[] = await getPointActivityByWalletId(customer?.wallet.wallet.walletNumber, page, pageSize);
            setItems(prev => [...prev, ...data]);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, [customer?.wallet.walletNumber, page, activeTab, pageSize]);

    useEffect((): void => {
        loadItems().then();
    }, [loadItems]);

    const resetAndSwitchTab = (tab: ActivityType): void => {
        setItems([]);
        setPage(1);
        setActiveTab(tab);
    };

    const loadNextPage = (): void => setPage(prev => prev + 1);

    return {
        items,
        loading,
        page,
        activeTab,
        setActiveTab: resetAndSwitchTab,
        loadNextPage,
    };
}