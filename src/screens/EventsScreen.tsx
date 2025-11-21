import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Event = {
    id: string;
};

// Temporary mock data – currently empty for sprint
const mockEvents: Event[] = [];

const EventsScreen: React.FC = () => {
    const hasEvents = mockEvents.length > 0;

    const renderEventItem = ({ item }: { item: Event }) => {
        return (
            <View style={styles.card} />
        );
    };

    return (
        <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
            <FlatList
                data={mockEvents}
                keyExtractor={(item) => item.id}
                renderItem={renderEventItem}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={[
                    styles.listContent,
                    !hasEvents && styles.listContentEmpty,
                ]}
                ListHeaderComponent={
                    <View style={styles.header}>
                        <Text style={styles.title}>Events</Text>
                        <Text style={styles.subtitle}>Register and earn points</Text>
                    </View>
                }
                ListEmptyComponent={
                    <View style={styles.emptyStateContainer}>
                        <Text style={styles.emptyStateTitle}>No upcoming events yet</Text>
                        <Text style={styles.emptyStateSubtitle}>
                            Check back later to see new events you can join.
                        </Text>
                    </View>
                }
            />
        </SafeAreaView>
    );
};

export default EventsScreen;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },

    header: {
        paddingTop: 16,
        paddingBottom: 12,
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

    listContent: {
        paddingHorizontal: 16,
        paddingBottom: 16,
    },
    listContentEmpty: {
        flexGrow: 1,
    },

    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        paddingVertical: 16,
        paddingHorizontal: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#E3E3E8',
    },

    emptyStateContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 32,
    },
    emptyStateTitle: {
        fontSize: 16,
        fontWeight: '500',
        color: '#000000',
        marginBottom: 4,
    },
    emptyStateSubtitle: {
        fontSize: 14,
        color: '#717182',
        textAlign: 'center',
    },
});
