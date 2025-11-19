import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ActivityHistory from "@/src/components/activity/ActivityHistory";

export default function ProfileScreen() {
    return (
        <View style={styles.container}>
            <Text>Profile Screen</Text>
            <ActivityHistory />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        margin: 16
    }
});