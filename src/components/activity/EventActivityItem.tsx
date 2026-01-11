import {EventActivity} from "@/src/types/eventActivity";
import {useTheme} from '@/src/theme/ThemeContext';
import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {JSX} from "react/jsx-runtime";

export function EventActivityItem({item}: { item: EventActivity }): JSX.Element {
    const {theme} = useTheme();
    const styles = createStyles(theme);

    return (
        <View style={styles.container}>
            <View style={[
                styles.symbolContainer,
                {backgroundColor: theme.colors.primary + "22"}
            ]}>
                <Text style={[styles.symbol, {color: theme.colors.primary}]}>
                    🎉
                </Text>
            </View>

            <View style={styles.textSection}>
                <Text style={styles.title}>{item.event.title}</Text>
                <Text style={styles.timestamp}>
                    {item.event.startTime}
                </Text>
            </View>

            <View>
                <Text style={styles.points}>
                    {item.itemsContributed.length} Contributed
                </Text>
                <Text style={styles.points}>
                    {item.itemsClaimed.length} claimed
                </Text>
            </View>
        </View>
    );
}

const createStyles = (theme: any) =>
    StyleSheet.create({
        container: {
            flexDirection: "row",
            alignItems: "center",
            borderWidth: StyleSheet.hairlineWidth,
            borderColor: theme.colors.dropdownBorder,
            marginVertical: 8,
            borderRadius: 10,
            padding: 10,
            minHeight: 70,
            backgroundColor: theme.colors.cardBackground,
        },

        symbolContainer: {
            width: 30,
            height: 30,
            justifyContent: "center",
            alignItems: "center",
            borderRadius: 15,
        },

        symbol: {
            fontSize: 16,
            lineHeight: 30,
        },

        textSection: {
            flex: 1,
            marginHorizontal: 10,
        },

        title: {
            fontSize: 14,
            fontWeight: "500",
            marginBottom: 4,
            color: theme.colors.text,
        },

        timestamp: {
            fontSize: 12,
            color: theme.colors.lightText,
        },

        points: {
            fontSize: 13,
            fontWeight: "500",
            color: theme.colors.primary,
        },
    });
