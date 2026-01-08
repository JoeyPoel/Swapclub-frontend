import {JSX} from "react/jsx-runtime";
import {StyleSheet, Text, View} from "react-native";
import {useTheme} from "@/src/theme/ThemeContext";
import React from "react";
import {LucideIcon} from "lucide-react-native";

type WalletStatisticProps = {
    color?: string;
    icon?: LucideIcon;
    text: string;
    count: number;
}

export default function WalletStatistic(props: WalletStatisticProps): JSX.Element {
    const { theme } = useTheme();
    const styles = createStyles(theme);

    return (
        <View style={styles.container}>
            <View style={styles.left}>
                {props.icon && <props.icon size={16} color={props.color ?? theme.colors.primary} />}
                <Text style={[styles.text, { color: props.color ?? theme.colors.primary }]}>{props.text}</Text>
            </View>

            <Text style={styles.count}>{props.count}</Text>
        </View>
    )
}

const createStyles = (theme: any) => StyleSheet.create({
    container: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 8,
    },
    left: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8
    },
    text: {
        fontSize: 14,
    },
    count: {
        fontSize: 14,
        color: theme.colors.text,
        fontWeight: "500"
    },
});