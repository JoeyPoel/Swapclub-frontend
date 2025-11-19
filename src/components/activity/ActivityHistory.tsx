import {StyleSheet, Text, View, FlatList} from 'react-native';
import React, {useEffect, useState} from 'react';
import {getActivityHistory} from "@/src/services/activity";
import {IActivityItem} from "@/src/types/activityItem";
import ActivityItem from "@/src/components/activity/ActivityItem";
import {JSX} from "react/jsx-runtime";

export default function ActivityHistory(): JSX.Element {
    const [items, setItems] = useState<IActivityItem[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [page, setPage] = useState<number>(1);
    const PAGE_SIZE: number = 50;

    useEffect((): void => {
        (async (): Promise<void> => {
            await loadItems(page);
        })();
    }, [page]);

    const loadItems = async (pageNumber: number): Promise<void> => {
        setLoading(true);
        // Dit kan later de echte API call zijn met pagina + limit
        const data: IActivityItem[] = await getActivityHistory(pageNumber, PAGE_SIZE);
        setItems((prev: IActivityItem[]) => [...prev, ...data]);
        setLoading(false);
    };

    const renderItem = ({ item }: {item: IActivityItem}) => (
        <ActivityItem item={item} />
    );

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Activity History</Text>
            <Text style={styles.paragraph}>View your points and event history</Text>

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
    emptyActivityContainer: {
        padding: 18,
        alignItems: "center",
    },
    emptyActivityText: {
        color: "#717182",
        fontSize: 14,
    }
});