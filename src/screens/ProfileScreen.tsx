import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ActivityHistory from "@/src/components/ActivityHistory";

export default function ProfileScreen() {
    return (
        <View>
            <Text>Profile Screen</Text>
            <ActivityHistory />
        </View>
    );
}

const styles = StyleSheet.create({
});