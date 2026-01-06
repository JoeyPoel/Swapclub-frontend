import {JSX} from "react/jsx-runtime";
import {StyleSheet, Text, View} from "react-native";
import {useTheme} from "@/src/theme/ThemeContext";
import React, {ReactElement} from "react";

type WalletStatisticProps = {
    color?: string;
    icon?: ReactElement;
    text: string;
    count: number;
}

export default function WalletStatistic(props: WalletStatisticProps): JSX.Element {
    const { theme } = useTheme();
    const styles = createStyles(theme);

    return (
        <View>
            {props.icon}
            <Text>{props.text}</Text>
            <Text>{props.count}</Text>
        </View>
    )
}

const createStyles = (theme: any) => StyleSheet.create({

});