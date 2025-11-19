import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

export default function ActivityHistory() {
    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Activity History</Text>
            <Text style={styles.paragraph}>View your points and event history</Text>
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
    },
    heading: {
        fontSize: 16,
        fontWeight: "bold",
        marginBottom: 6,
    },
    paragraph: {
        fontSize: 14,
        color: "#717182"
    }
});