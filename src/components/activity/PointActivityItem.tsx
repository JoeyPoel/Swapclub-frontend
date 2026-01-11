import {useTheme} from '@/src/theme/ThemeContext';
import {IActivityItem} from "@/src/types/activityItem";
import {formatTimeAgo} from "@/src/utils/date";
import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {JSX} from "react/jsx-runtime";

interface Props {
    item: IActivityItem;
}

/**
 * Renders a single activity entry in the activity history list.
 * @param item contains the activity data, including title, timestamp and points.
 * @author Rowen Zaal.
 */
export function PointActivityItem({item}: { item: IActivityItem }): JSX.Element {
    const {theme} = useTheme();
    const styles = createStyles(theme);

    const isPositive = item.points >= 0;
    const symbol = isPositive ? "+" : "-";
    const formattedPoints = isPositive ? `+${item.points}` : `${item.points}`;

    return (
        <View style={styles.container}>
            <View style={[
                styles.symbolContainer,
                isPositive ? styles.positiveBackground : styles.negativeBackground
            ]}>
                <Text style={[
                    styles.symbol,
                    isPositive ? styles.positiveColor : styles.negativeColor
                ]}>
                    {symbol}
                </Text>
            </View>

            <View style={styles.textSection}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.timestamp}>
                    {formatTimeAgo(item.timestamp)}
                </Text>
            </View>

            <Text style={[
                styles.points,
                isPositive ? styles.positiveColor : styles.negativeColor
            ]}>
                {formattedPoints}
            </Text>
        </View>
    );
}


const createStyles = (theme: any) => StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.dropdownBorder,
        marginVertical: 8,
        borderRadius: 10,
        padding: 10,
        minHeight: 70,
    },
    symbolContainer: {
        width: 30,
        height: 30,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 15,
    },
    symbol: {
        fontSize: 18,
        lineHeight: 30,
        paddingBottom: 3
    },
    positiveColor: {
        color: "green",
    },
    negativeColor: {
        color: "red",
    },
    positiveBackground: {
        backgroundColor: "rgba(0,128,0,0.1)",
    },
    negativeBackground: {
        backgroundColor: "rgba(255,0,0,0.1)",
    },
    textSection: {
        flex: 1,
        marginHorizontal: 10,
    },
    title: {
        fontSize: 14,
        marginBottom: 5,
        color: theme.colors.text,
    },
    timestamp: {
        fontSize: 12,
        color: theme.colors.lightText,
    },
    points: {
        fontSize: 18,
    },
});
