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
        <View>
            {props.icon && <props.icon size={20} color={props.color ?? theme.colors.primary} />}

            <Text>{props.text}</Text>
            <Text>{props.count}</Text>
        </View>
    )
}

const createStyles = (theme: any) => StyleSheet.create({

});