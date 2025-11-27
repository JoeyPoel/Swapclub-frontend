import { useTheme } from '@/src/theme/ThemeContext';
import React from 'react';
import {
    FlatList,
    StyleSheet,
    View,
    Text,
    ImageBackground,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

// Temporary Event type for the front-end
type Event = {
    id: string;
    title: string;
    startTime: string;
    endTime: string;
    location: string;
    capacityLabel: string;
    day: string;
    monthShort: string;
    imageUrl: string;
    signedUp?: boolean;
};

// Temporary mock data
const mockEvents: Event[] = [
    {
        id: '1',
        title: 'First Saturdays - Gallery Tour',
        startTime: '16:00',
        endTime: '17:30',
        location: 'Gallery District',
        capacityLabel: '45/80',
        day: '01',
        monthShort: 'NOV',
        imageUrl:
            'https://images.pexels.com/photos/3735641/pexels-photo-3735641.jpeg',
    },
    {
        id: '2',
        title: 'Downton Clothing Swap',
        startTime: '14:00',
        endTime: '18:00',
        location: 'Community Center, Downtown',
        capacityLabel: '32/60',
        day: '06',
        monthShort: 'NOV',
        imageUrl:
            'https://images.pexels.com/photos/1407354/pexels-photo-1407354.jpeg',
        signedUp: true,
    },
];

const EventsScreen: React.FC = () => {
    const { theme } = useTheme();
    const styles = createStyles(theme);
    const hasEvents = mockEvents.length > 0;

    const renderEventItem = ({ item }: { item: Event }) => {
        return (
            <View style={styles.card}>
                <ImageBackground
                    source={{ uri: item.imageUrl }}
                    style={styles.cardImage}
                >
                    {/* Date badge */}
                    <View style={styles.dateBadge}>
                        <Text style={styles.dateDay}>{item.day}</Text>
                        <Text style={styles.dateMonth}>{item.monthShort}</Text>
                    </View>

                    {/* Signed up badge */}
                    {item.signedUp && (
                        <View style={styles.signedUpBadge}>
                            <Text style={styles.signedUpText}>Signed up</Text>
                        </View>
                    )}
                </ImageBackground>

                <View style={styles.cardContent}>
                    {/* Title */}
                    <Text style={styles.cardTitle}>{item.title}</Text>

                    {/* Time row */}
                    <View style={styles.metaRow}>
                        <Ionicons
                            name="time-outline"
                            size={16}
                            color="#717182"
                            style={styles.metaIcon}
                        />
                        <Text style={styles.metaText}>
                            {item.startTime} - {item.endTime}
                        </Text>
                    </View>

                    {/* Location row */}
                    <View style={styles.metaRow}>
                        <Ionicons
                            name="location-outline"
                            size={16}
                            color="#717182"
                            style={styles.metaIcon}
                        />
                        <Text style={styles.metaText}>{item.location}</Text>
                    </View>

                    {/* Capacity */}
                    <View style={styles.footerRow}>
                        <View style={{ flex: 1 }} />
                        <Text style={styles.capacityText}>{item.capacityLabel}</Text>
                    </View>
                </View>
            </View>
        );
    };

    return (
        <SafeAreaView
            style={styles.safeArea}
            edges={['left', 'right']}
        >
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

const createStyles = (theme: any) =>
    StyleSheet.create({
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
            flexGrow: 1,
        },

        card: {
            backgroundColor: theme.colors.cardBackground,
            borderRadius: 16,
            overflow: 'hidden',
            marginBottom: 16,
            borderWidth: 1,
            borderColor: theme.colors.dropdownBorder,
        },

        cardImage: {
            height: 200,
            justifyContent: 'space-between',
        },

        dateBadge: {
            position: 'absolute',
            top: 16,
            right: 16,
            backgroundColor: theme.colors.cardBackground,
            borderRadius: 12,
            paddingVertical: 6,
            paddingHorizontal: 12,
            alignItems: 'center',
        },
        dateDay: {
            fontSize: 16,
            fontWeight: '700',
            color: theme.colors.text,
        },
        dateMonth: {
            fontSize: 12,
            fontWeight: '400',
            color: theme.colors.dateMonth,
        },

        signedUpBadge: {
            position: 'absolute',
            left: 16,
            bottom: 12,
            backgroundColor: theme.colors.signedUpBadge,
            borderRadius: 999,
            paddingVertical: 4,
            paddingHorizontal: 10,
        },
        signedUpText: {
            fontSize: 12,
            fontWeight: '600',
            color: theme.colors.pointsText,
        },

        cardContent: {
            paddingHorizontal: 16,
            paddingVertical: 16,
        },
        cardTitle: {
            fontSize: 16,
            fontWeight: '500',
            color: theme.colors.text,
            marginBottom: 10,
        },

        metaRow: {
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 4,
        },
        metaIcon: {
            marginRight: 6,
            top: 1.2,
        },
        metaText: {
            fontSize: 14,
            color: theme.colors.secondary,
        },

        footerRow: {
            marginTop: 10,
            flexDirection: 'row',
            alignItems: 'center',
        },
        capacityText: {
            fontSize: 14,
            color: theme.colors.secondary,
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
            color: theme.colors.text,
            marginBottom: 4,
        },
        emptyStateSubtitle: {
            fontSize: 14,
            color: theme.colors.secondary,
            textAlign: 'center',
        },
    });
