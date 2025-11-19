import {ScrollView, StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import {getActivityHistory} from "@/src/services/activity";
import ActivityItem from "@/src/components/activity/ActivityItem";
import {IActivityItem} from "@/src/types/activityItem";
import {JSX} from "react/jsx-runtime";

export default function ActivityHistory(): JSX.Element {
    const [items, setItems] = useState<IActivityItem[]>([]);

    useEffect((): void => {
        getActivityHistory().then(setItems);
    }, [])

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Activity History</Text>
            <Text style={styles.paragraph}>View your points and event history</Text>

            <ScrollView style={styles.scrollview}>
                {items.map((item: IActivityItem) => (
                    <ActivityItem key={item.id} item={item} />
                ))}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        borderRadius: 15,
        padding: 18,
        borderColor: "#ccc",
        borderWidth: StyleSheet.hairlineWidth,
        borderStyle: "solid",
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
    scrollview: {
        flex: 1,
    }
});