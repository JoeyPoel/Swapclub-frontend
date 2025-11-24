import { useTheme } from '@/src/theme/ThemeContext';
import React from 'react';
import {
    FlatList,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Event = {
    id: string;
    title: string;
};

// Temporary mock data – will later be replaced by backend data
const mockEvents: Event[] = [
    { id: '1', title: 'First Saturdays - Gallery Tour' },
    { id: '2', title: 'Downtown Clothing Swap' },
];

const EventsScreen: React.FC = () => {
    const { theme } = useTheme();
    const styles = createStyles(theme);
    const hasEvents = mockEvents.length > 0;

    const renderEventItem = ({ item }: { item: Event }) => {
        return (
            <View style={styles.card}>
                <Text style={styles.cardTitle}>{item.title}</Text>
            </View>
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

const createStyles = (theme: any) => StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },

    header: {
        paddingTop: 16,
        paddingBottom: 12,
    },
    title: {
        fontSize: 16,
        fontWeight: '400',
        color: theme.colors.text,
    },
    subtitle: {
        marginTop: 4,
        fontSize: 14,
        fontWeight: '400',
        color: theme.colors.secondary,
    },

    listContent: {
        paddingHorizontal: 16,
        paddingBottom: 16,
    },
    listContentEmpty: {
        paddingHorizontal: 16,
        paddingBottom: 16,
    },

    card: {
        backgroundColor: theme.colors.cardBackground,
        borderRadius: 16,
        paddingVertical: 16,
        paddingHorizontal: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: theme.colors.dropdownBorder,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: '500',
        color: theme.colors.text,
    },

    emptyStateContainer: {
        alignItems: 'center',
        paddingHorizontal: 32,
        marginTop: 40,
    },
    emptyStateTitle: {
        fontSize: 16,
        fontWeight: '500',
        color: theme.colors.text,
        marginBottom: 4,
    },
    emptyStateSubtitle: {
        fontSize: 14,
        color: theme.colors.secondary,
        textAlign: 'center',
    },
});