import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

export default function ActivityHistory() {
    return (
        <View style={styles.container}>
            <Text>Activity History</Text>
            <Text>View your points and event history</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fff",
    }
});