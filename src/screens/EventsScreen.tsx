import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

/**
 * EventsScreen
 */
const EventsScreen: React.FC = () => {
    return (
        <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
            <View style={styles.header}>
                <Text style={styles.title}>Events</Text>
                <Text style={styles.subtitle}>Register and earn points</Text>
            </View>
        </SafeAreaView>
    );
};

export default EventsScreen;

/* ------------------------------------------------------ */
/* ------------------------- STYLES ---------------------- */
/* ------------------------------------------------------ */

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    header: {
        paddingTop: 16,
        paddingBottom: 12,
        paddingHorizontal: 16,
    },
    title: {
        fontSize: 16,
        fontWeight: '400',
        color: '#000000',
    },
    subtitle: {
        marginTop: 4,
        fontSize: 14,
        fontWeight: '400',
        color: '#717182',
    },
});