import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Wallet from "@/src/components/Wallet";
import ActivityHistory from "@/src/components/activity/ActivityHistory";
import {JSX} from "react/jsx-runtime";

export default function ProfileScreen(): JSX.Element {
    return (
        <View style={styles.container}>
            <Wallet />
            <ActivityHistory />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        margin: 16
    }
});