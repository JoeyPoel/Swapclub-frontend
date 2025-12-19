/**
 * Description: EventDetailsModal presents detailed information about a selected event
 * in a modal, including time, location, description, and external links.
 * @author Abdullah Dasar
 */

import React, { useMemo, useRef } from "react";
import {
    Modal,
    View,
    Text,
    StyleSheet,
    ImageBackground,
    Pressable,
    ScrollView,
    Linking,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/src/theme/ThemeContext";
import { IEvent } from "@/src/types/event";

/**
 * Props definition for the EventDetailsModal component.
 */
type Props = {
    visible: boolean;
    event: IEvent | null;
    onClose: () => void;
};

/**
 * Formats a start and end ISO timestamp into a readable date and time range.
 * This keeps formatting logic out of the render function.
 */
function formatTimeRange(startISO: string, endISO: string) {
    const start = new Date(startISO);
    const end = new Date(endISO);

    const dateLabel = start.toLocaleDateString("en-US", {
        weekday: "long",
        month: "short",
        day: "numeric",
    });

    const startTime = start.toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
    });

    const endTime = end.toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
    });

    return `${dateLabel} · ${startTime} – ${endTime}`;
}

/**
 * Modal component that displays full event details.
 * The modal supports safe external linking and prevents link spam by throttling taps.
 */
export const EventDetailsModal: React.FC<Props> = ({ visible, event, onClose }) => {
    const { theme } = useTheme();

    // Memoize styles to prevent unnecessary recalculations on re-render
    const styles = useMemo(() => createStyles(theme), [theme]);

    /**
     * Ref used as a simple lock to prevent multiple rapid
     * Linking.openURL calls when a user taps repeatedly.
     */
    const openLockRef = useRef(false);

    // Do not render the modal if no event is selected
    if (!event) return null;

    /**
     * Determine the Maps URL.
     * If none is provided by the API, a Google Maps search URL is generated.
     */
    const mapsUrl =
        event.mapsUrl?.trim() ||
        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.location)}`;

    /**
     * Fallback text in case no description is provided.
     */
    const aboutText =
        event.aboutText?.trim() ||
        "More information will be available soon.";

    const registrationUrl = event.registrationUrl?.trim();

    /**
     * Safely opens an external URL.
     * Includes validation, error handling, and a short cooldown to prevent spam taps.
     */
    const openUrl = async (url: string) => {
        const cleaned = url?.trim();
        if (!cleaned) return;

        // Prevent rapid repeated taps
        if (openLockRef.current) return;
        openLockRef.current = true;

        try {
            const supported = await Linking.canOpenURL(cleaned);
            if (!supported) return;

            await Linking.openURL(cleaned);
        } catch (e) {
            console.error("Failed to open URL:", cleaned, e);
        } finally {
            // Small cooldown before allowing another attempt
            setTimeout(() => {
                openLockRef.current = false;
            }, 900);
        }
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
        >
            <View style={styles.backdrop}>
                {/* Invisible backdrop to close modal when tapping outside */}
                <Pressable style={styles.backdropPress} onPress={onClose} />

                <View style={styles.sheet}>
                    {/* Hero image with close button */}
                    <View style={styles.heroWrapper}>
                        <ImageBackground source={{ uri: event.imageUrl }} style={styles.heroImage}>
                            <Pressable style={styles.closeBtn} onPress={onClose} hitSlop={12}>
                                <Ionicons name="close" size={22} color={theme.colors.text} />
                            </Pressable>
                        </ImageBackground>
                    </View>

                    {/* Scrollable content section */}
                    <View style={styles.body}>
                        <ScrollView
                            style={styles.scroll}
                            contentContainerStyle={styles.scrollContent}
                            showsVerticalScrollIndicator={false}
                            keyboardShouldPersistTaps="handled"
                        >
                            <Text style={styles.title}>{event.title}</Text>

                            <Text style={styles.dateLine}>
                                {formatTimeRange(event.startTime, event.endTime)}
                            </Text>

                            {/* Location header with optional external link */}
                            <View style={styles.locationHeaderRow}>
                                <Text style={styles.sectionLabel}>Location</Text>

                                <Pressable
                                    style={styles.hqLink}
                                    onPress={() =>
                                        openUrl("https://www.instagram.com/theswapclub.ams/")
                                    }
                                >
                                    <Text style={styles.hqLinkText}>The Swap Club HQ</Text>
                                    <Ionicons
                                        name="open-outline"
                                        size={14}
                                        color={theme.colors.primary}
                                        style={{ marginLeft: 6, top: 1 }}
                                    />
                                </Pressable>
                            </View>

                            {/* Location card opens Maps */}
                            <Pressable
                                style={styles.locationCard}
                                onPress={() => openUrl(mapsUrl)}
                            >
                                <Ionicons
                                    name="location-outline"
                                    size={34}
                                    color={theme.colors.primary}
                                />
                                <Text style={styles.locationName}>{event.location}</Text>
                                <Text style={styles.locationHint}>Click to open in Maps</Text>
                            </Pressable>

                            {/* About section */}
                            <Text style={styles.sectionTitle}>About this event</Text>
                            <Text style={styles.aboutText}>{aboutText}</Text>

                            {/* Registration button */}
                            <Pressable
                                style={[
                                    styles.bookBtn,
                                    !registrationUrl && styles.bookBtnDisabled,
                                ]}
                                onPress={() => registrationUrl && openUrl(registrationUrl)}
                                disabled={!registrationUrl}
                            >
                                <Text style={styles.bookBtnText}>Book Event</Text>
                            </Pressable>
                        </ScrollView>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

const createStyles = (theme: any) =>
    StyleSheet.create({
        backdrop: {
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.55)",
            paddingHorizontal: 16,
            justifyContent: "center",
            alignItems: "center",
        },

        backdropPress: {
            position: "absolute",
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
        },

        sheet: {
            width: "100%",
            maxWidth: 520,
            maxHeight: "80%",
            backgroundColor: theme.colors.cardBackground,
            borderRadius: 18,
            overflow: "hidden",
            borderWidth: 1,
            borderColor: theme.colors.dropdownBorder,
        },

        heroWrapper: {
            width: "100%",
        },
        heroImage: {
            height: 220,
            width: "100%",
        },

        closeBtn: {
            position: "absolute",
            top: 14,
            right: 14,
            width: 36,
            height: 36,
            borderRadius: 18,
            backgroundColor: theme.colors.cardBackground,
            alignItems: "center",
            justifyContent: "center",
            borderWidth: 1,
            borderColor: theme.colors.dropdownBorder,
        },

        body: {
            flexShrink: 1,
            backgroundColor: theme.colors.cardBackground,
        },

        scroll: {
            flexShrink: 1,
        },

        scrollContent: {
            paddingHorizontal: 18,
            paddingTop: 18,
            paddingBottom: 18,
        },

        title: {
            fontSize: 22,
            fontWeight: "700",
            color: theme.colors.text,
        },
        dateLine: {
            marginTop: 8,
            fontSize: 14,
            color: theme.colors.secondary,
        },

        locationHeaderRow: {
            marginTop: 28,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
        },
        sectionLabel: {
            fontSize: 16,
            fontWeight: "500",
            color: theme.colors.text,
        },
        hqLink: {
            flexDirection: "row",
            alignItems: "center",
        },
        hqLinkText: {
            fontSize: 14,
            fontWeight: "500",
            color: theme.colors.primary,
        },

        locationCard: {
            marginTop: 10,
            backgroundColor: theme.colors.background,
            borderRadius: 10,
            paddingVertical: 24,
            paddingHorizontal: 14,
            alignItems: "center",
            borderWidth: 1,
            borderColor: theme.colors.dropdownBorder,
        },
        locationName: {
            marginTop: 10,
            fontSize: 16,
            fontWeight: "600",
            color: theme.colors.text,
        },
        locationHint: {
            marginTop: 6,
            fontSize: 13,
            color: theme.colors.secondary,
        },

        sectionTitle: {
            marginTop: 26,
            fontSize: 16,
            fontWeight: "500",
            color: theme.colors.text,
        },
        aboutText: {
            marginTop: 8,
            fontSize: 14,
            lineHeight: 20,
            color: theme.colors.secondary,
        },

        bookBtn: {
            marginTop: 26,
            height: 52,
            borderRadius: 12,
            backgroundColor: theme.colors.primary,
            alignItems: "center",
            justifyContent: "center",
        },
        bookBtnDisabled: {
            opacity: 0.5,
        },
        bookBtnText: {
            fontSize: 16,
            fontWeight: "700",
            color: "#FFFFFF",
        },
    });