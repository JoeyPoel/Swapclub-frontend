/**
 * Description: EventsScreen displays a list of upcoming events fetched from an API,
 * shows them as cards, and allows users to view detailed information in a modal.
 * @author Abdullah Dasar
 */

import React, { useEffect, useState } from 'react';
import {
    FlatList,
    StyleSheet,
    View,
    Text,
    ImageBackground,
    ActivityIndicator,
    Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/src/theme/ThemeContext';
import { getAllEvents } from '@/src/services/events';
import { IEvent } from '@/src/types/event';
import { EventDetailsModal } from '@/src/components/EventDetailsModal';

/**
 * Data structure used specifically for rendering an event card in the list.
 * This separates UI-friendly data from the raw API model.
 */
type EventCardData = {
    id: string;
    title: string;
    startTimeLabel: string;
    endTimeLabel: string;
    location: string;
    day: string;
    monthShort: string;
    imageUrl: string;

    // Original values needed for the details modal
    startTimeISO: string;
    endTimeISO: string;
    aboutText?: string | null;
    mapsUrl?: string | null;
    registrationUrl?: string | null;
};

/**
 * Maps a raw IEvent object from the API to a UI-friendly EventCardData object.
 * Formatting is handled here to keep the render logic clean and readable.
 */
function mapEventToCardData(event: IEvent): EventCardData {
    const start = new Date(event.startTime);
    const end = new Date(event.endTime);

    // Extract and format date parts for the date badge
    const day = start.getDate().toString().padStart(2, '0');
    const monthShort = start
        .toLocaleString('en-US', { month: 'short' })
        .toUpperCase();

    // Format time labels for display
    const startTimeLabel = start.toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
    });

    const endTimeLabel = end.toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
    });

    return {
        id: event.id,
        title: event.title,
        startTimeLabel,
        endTimeLabel,
        location: event.location,
        day,
        monthShort,
        imageUrl: event.imageUrl,

        // Keep original values for modal usage
        startTimeISO: event.startTime,
        endTimeISO: event.endTime,
        aboutText: event.aboutText,
        mapsUrl: event.mapsUrl ?? null,
        registrationUrl: event.registrationUrl ?? null,
    };
}

/**
 * Main screen component that renders the events overview.
 */
const EventsScreen: React.FC = () => {
    const { theme } = useTheme();
    const styles = createStyles(theme);

    // Holds mapped event data for rendering
    const [events, setEvents] = useState<EventCardData[]>([]);

    // Controls loading indicator state
    const [loading, setLoading] = useState<boolean>(true);

    // State for the event details modal
    const [selectedEvent, setSelectedEvent] = useState<IEvent | null>(null);
    const [detailsVisible, setDetailsVisible] = useState(false);

    /**
     * Fetch events once when the screen mounts.
     * Data is mapped before being stored to keep UI logic simple.
     */
    useEffect(() => {
        const loadEvents = async () => {
            try {
                setLoading(true);
                const data = await getAllEvents();
                const mapped = data.map(mapEventToCardData);
                setEvents(mapped);
            } catch (error) {
                console.error('Failed to load events:', error);
            } finally {
                setLoading(false);
            }
        };

        loadEvents();
    }, []);

    const hasEvents = events.length > 0;

    /**
     * Opens the details modal by reconstructing an IEvent object
     * from the selected card data.
     */
    const openDetails = (item: EventCardData) => {
        const e: IEvent = {
            id: item.id,
            title: item.title,
            aboutText: item.aboutText ?? null,
            startTime: item.startTimeISO,
            endTime: item.endTimeISO,
            location: item.location,
            imageUrl: item.imageUrl,
            mapsUrl: item.mapsUrl ?? null,
            registrationUrl: item.registrationUrl ?? null,
        };

        setSelectedEvent(e);
        setDetailsVisible(true);
    };

    /**
     * Renders a single event card inside the FlatList.
     */
    const renderEventItem = ({ item }: { item: EventCardData }) => {
        return (
            <Pressable
                onPress={() => openDetails(item)}
                style={({ pressed }) => [{ opacity: pressed ? 0.95 : 1 }]}
            >
                <View style={styles.card}>
                    <ImageBackground source={{ uri: item.imageUrl }} style={styles.cardImage}>
                        {/* Date badge overlay */}
                        <View style={styles.dateBadge}>
                            <Text style={styles.dateDay}>{item.day}</Text>
                            <Text style={styles.dateMonth}>{item.monthShort}</Text>
                        </View>
                    </ImageBackground>

                    <View style={styles.cardContent}>
                        <Text style={styles.cardTitle}>{item.title}</Text>

                        {/* Time information */}
                        <View style={styles.metaRow}>
                            <Ionicons
                                name="time-outline"
                                size={16}
                                color="#717182"
                                style={styles.metaIcon}
                            />
                            <Text style={styles.metaText}>
                                {item.startTimeLabel} - {item.endTimeLabel}
                            </Text>
                        </View>

                        {/* Location information */}
                        <View style={styles.metaRow}>
                            <Ionicons
                                name="location-outline"
                                size={16}
                                color="#717182"
                                style={styles.metaIcon}
                            />
                            <Text style={styles.metaText}>{item.location}</Text>
                        </View>
                    </View>
                </View>
            </Pressable>
        );
    };

    /**
     * Show loading indicator while events are being fetched.
     */
    if (loading) {
        return (
            <SafeAreaView style={styles.safeArea} edges={['left', 'right']}>
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <ActivityIndicator size="large" color={theme.colors.primary} />
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.safeArea} edges={['left', 'right']}>
            <FlatList
                data={events}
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

            {/* Event details modal */}
            <EventDetailsModal
                visible={detailsVisible}
                event={selectedEvent}
                onClose={() => {
                    setDetailsVisible(false);
                    setSelectedEvent(null);
                }}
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