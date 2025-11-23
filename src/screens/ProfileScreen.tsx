import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Wallet from "@/src/components/Wallet";
import ActivityHistory from "@/src/components/activity/ActivityHistory";
import {JSX} from "react/jsx-runtime";

export default function ProfileScreen(): JSX.Element {
    return (
        <ScrollView nestedScrollEnabled={true}>
        <View style={styles.container}>
            <Wallet />
            <ActivityHistory />
        </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        margin: 16
    }
});