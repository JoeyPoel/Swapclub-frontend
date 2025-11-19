import {StyleSheet, Text, View, FlatList, TouchableOpacity} from 'react-native';
import React, {useEffect, useState} from 'react';
import {getActivityHistory} from "@/src/services/activity";
import {IActivityItem, ActivityType} from "@/src/types/activityItem";
import ActivityItem from "@/src/components/activity/ActivityItem";
import {JSX} from "react/jsx-runtime";

export default function ActivityHistory(): JSX.Element {
    const [items, setItems] = useState<IActivityItem[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [page, setPage] = useState<number>(1);
    const [activeTab, setActiveTab] = useState<ActivityType>("points");
    const PAGE_SIZE: number = 50;

    useEffect((): void => {
        (async (): Promise<void> => {
            await loadItems(page, activeTab);
        })();
    }, [page]);

    //TODO: Make events tab.
    const loadItems = async (pageNumber: number, type: ActivityType): Promise<void> => {
        setLoading(true);

        if (type === "points") {
            const data: IActivityItem[] = await getActivityHistory(pageNumber, PAGE_SIZE);
            setItems((prev: IActivityItem[]) => [...prev, ...data]);
        } else {
            setItems([]);
        }

        setLoading(false);
    };

    const renderItem = ({ item }: {item: IActivityItem}) => (
        <ActivityItem item={item} />
    );

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Activity History</Text>
            <Text style={styles.paragraph}>View your points and event history</Text>

            <View style={styles.tabContainer}>
                {(["points", "events"] as ActivityType[]).map((tab) => (
                    <TouchableOpacity
                        key={tab}
                        style={[
                            styles.tabButton,
                            activeTab === tab && styles.activeTabButton
                        ]}
                        onPress={() => setActiveTab(tab)}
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

            <FlatList
                data={items}
                renderItem={renderItem}
                keyExtractor={(item, index) => `${item.id}-${index}`}
                onEndReached={(): void => setPage(prev => prev + 1)}
                onEndReachedThreshold={0.5}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={() => (
                    <View style={styles.emptyActivityContainer}>
                        <Text style={styles.emptyActivityText}>
                            No activity yet
                        </Text>
                    </View>
                )}
            />
        </View>
    );
};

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