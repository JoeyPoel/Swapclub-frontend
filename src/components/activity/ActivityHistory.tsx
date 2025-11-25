import {StyleSheet, Text, View, TouchableOpacity, ActivityIndicator, ScrollView} from 'react-native';
import React, {useEffect, useState} from 'react';
import {getActivityHistory} from "@/src/services/activity";
import {IActivityItem, ActivityType} from "@/src/types/activityItem";
import ActivityItem from "@/src/components/activity/ActivityItem";
import {JSX} from "react/jsx-runtime";

/**
* Displays a paginated list of the activity items for the user, currently defaulting to "Points".
* Users can toggle between "Points" and "Events" tabs.
* @author Rowen Zaal.
*/
export default function ActivityHistory(): JSX.Element {
    const [items, setItems] = useState<IActivityItem[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [page, setPage] = useState<number>(1);
    const [activeTab, setActiveTab] = useState<ActivityType>("points");
    const PAGE_SIZE = 50;

    useEffect(() => {
        (async () => {
            await loadItems(page, activeTab);
        })();
    }, [page, activeTab]);

    const loadItems = async (pageNumber: number, type: ActivityType) => {
        setLoading(true);

        await new Promise(resolve => setTimeout(resolve, 1000)); // demo wait

        if (type === "points") {
            const data: IActivityItem[] = await getActivityHistory(pageNumber, PAGE_SIZE);
            setItems(prev => [...prev, ...data]);
        } else {
            setItems([]);
        }

        setLoading(false);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Activity History</Text>
            <Text style={styles.paragraph}>View your points and event history</Text>

            {/* Tabs */}
            <View style={styles.tabContainer}>
                {(["points", "events"] as ActivityType[]).map((tab) => (
                    <TouchableOpacity
                        key={tab}
                        style={[
                            styles.tabButton,
                            activeTab === tab && styles.activeTabButton
                        ]}
                        onPress={() => {
                            setItems([]);
                            setPage(1);
                            setActiveTab(tab);
                        }}
                    >
                        <Text
                            style={[
                                styles.tabText,
                                activeTab === tab && styles.activeTabText
                            ]}
                        >
                            {tab === "points" ? "Points" : "Events"}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <ScrollView
                style={{ maxHeight: 350 }}
                onScroll={({ nativeEvent }) => {
                    const paddingToBottom = 40;
                    const isBottom =
                        nativeEvent.layoutMeasurement.height + nativeEvent.contentOffset.y >=
                        nativeEvent.contentSize.height - paddingToBottom;

                    if (isBottom && !loading) {
                        setPage(prev => prev + 1);
                    }
                }}
                scrollEventThrottle={16}
            >
                {items.length === 0 && !loading && (
                    <View style={styles.emptyActivityContainer}>
                        <Text style={styles.emptyActivityText}>No activity yet</Text>
                    </View>
                )}

                {items.map((item, index) => (
                    <ActivityItem key={`${item.id}-${index}`} item={item} />
                ))}

                {loading && (
                    <View style={{ padding: 18, alignItems: 'center' }}>
                        <ActivityIndicator size="small" color="#1A5D7A" />
                    </View>
                )}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#fff",
        borderRadius: 15,
        padding: 18,
        borderColor: "#ccc",
        borderWidth: StyleSheet.hairlineWidth,
        borderStyle: "solid",
        maxHeight: 500,
    },
    heading: {
        fontSize: 16,
        fontWeight: "bold",
        marginBottom: 6,
    },
    paragraph: {
        fontSize: 14,
        color: "#717182",
        marginBottom: 10,
    },
    tabContainer: {
        flexDirection: "row",
        marginBottom: 20,
    },
    tabButton: {
        flex: 1,
        paddingVertical: 6,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: "#ccc",
        marginRight: 6,
        alignItems: "center",
    },
    activeTabButton: {
        backgroundColor: "#1A5D7A",
        borderColor: "#1A5D7A",
    },
    tabText: {
        color: "#717182",
        fontWeight: "500",
    },
    activeTabText: {
        color: "#fff",
    },
    emptyActivityContainer: {
        padding: 18,
        alignItems: "center",
    },
    emptyActivityText: {
        color: "#717182",
        fontSize: 14,
    }
});
