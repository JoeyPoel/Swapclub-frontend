import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import {IActivityItem} from "@/src/types/activityItem";
import {JSX} from "react/jsx-runtime";

interface Props {
    item: IActivityItem;
}

export default function ActivityItem({ item }: Props): JSX.Element {
    const color: string = item.points > 0 ? "green" : "red";

    return (
        <View>
            <Text>{item.title}</Text>
            <Text>{item.timestamp}</Text>
            <Text style={{ color }}>{item.points}</Text>
        </View>
    );
};

const styles = StyleSheet.create({

});