import {StyleSheet, Text, View, TouchableOpacity, ActivityIndicator, ScrollView} from 'react-native';
import React from 'react';
import {ActivityType} from "@/src/types/activityItem";
import ActivityItem from "@/src/components/activity/ActivityItem";
import { useTheme } from '@/src/theme/ThemeContext';
import { JSX } from "react/jsx-runtime";
import {useActivities} from "@/src/hooks/useActivities";

/**
* Displays a paginated list of the activity items for the user, currently defaulting to "Points".
* Users can toggle between "Points" and "Events" tabs.
* @author Rowen Zaal.
*/
export default function ActivityHistory(): JSX.Element {
    const { theme } = useTheme();
    const styles = createStyles(theme);

    const { items, loading, activeTab, setActiveTab, loadNextPage } = useActivities(50);

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>Activity History</Text>
            <Text style={styles.paragraph}>View your points and event history</Text>

            {/* Tabs */}
            <View style={styles.tabContainer}>
                {(["points", "events"] as ActivityType[]).map((tab) => (
                    <TouchableOpacity
                        key={tab}
                        style={[
                            styles.tabButton,
                            activeTab === tab && styles.activeTabButton
                        ]}
                        disabled={activeTab === tab}
                        onPress={(): void => setActiveTab(tab)}
                    >
                        <Text
                            style={[
                                styles.tabText,
                                activeTab === tab && styles.activeTabText
                            ]}
                        >
                            {tab === "points" ? "Points" : "Events"}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <ScrollView
                nestedScrollEnabled={true}
                onScroll={({ nativeEvent }) => {
                    const isBottom =
                        nativeEvent.layoutMeasurement.height + nativeEvent.contentOffset.y >=
                        nativeEvent.contentSize.height;

                    if (isBottom && !loading) {
                        loadNextPage();
                    }
                }}
                scrollEventThrottle={16}
            >
                {items.length === 0 && !loading && (
                    <View style={styles.emptyActivityContainer}>
                        <Text style={styles.emptyActivityText}>No activity yet</Text>
                    </View>
                )}

                {items.map((item, index) => (
                    <ActivityItem key={`${item.id}-${index}`} item={item} />
                ))}

            {loading && (
                <View style={{ padding: 18, alignItems: 'center' }}>
                    <ActivityIndicator size="small" color={theme.colors.primary} />
                </View>
            )}
            </ScrollView>
        </View>
    );
}

const createStyles = (theme: any) => StyleSheet.create({
    container: {
        backgroundColor: theme.colors.cardBackground,
        borderRadius: 15,
        padding: 18,
        borderColor: theme.colors.dropdownBorder,
        borderWidth: StyleSheet.hairlineWidth,
        borderStyle: "solid",
        height: 500,
    },
    heading: {
        fontSize: 16,
        fontWeight: "bold",
        marginBottom: 6,
        color: theme.colors.text,
    },
    paragraph: {
        fontSize: 14,
        color: theme.colors.lightText,
        marginBottom: 10,
    },
    tabContainer: {
        flexDirection: "row",
        marginBottom: 20,
    },
    tabButton: {
        flex: 1,
        paddingVertical: 6,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: theme.colors.dropdownBorder,
        marginRight: 6,
        alignItems: "center",
    },
    activeTabButton: {
        backgroundColor: theme.colors.primary,
        borderColor: theme.colors.primary,
    },
    tabText: {
        color: theme.colors.lightText,
        fontWeight: "500",
    },
    activeTabText: {
        color: theme.colors.onButtonText,
    },
    emptyActivityContainer: {
        padding: 18,
        alignItems: "center",
    },
    emptyActivityText: {
        color: theme.colors.lightText,
        fontSize: 14,
    }
});
