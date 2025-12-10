import React from "react";
import {Pressable, StyleSheet} from "react-native";
import { useTheme } from "@/src/theme/ThemeContext";
import { router } from "expo-router";
import {ArrowLeft} from "lucide-react-native";

type BackButtonProps = {
    color?: string
}

export default function BackButton(props: BackButtonProps) {
    const { theme } = useTheme();

    return (
        <Pressable
            onPress={(): void => router.back()}
            style={({ pressed }) => [
                styles.button,
                {
                    opacity: pressed ? 0.7 : 1,
                    transform: [{ scale: pressed ? 0.95 : 1 }],
                },
            ]}
        >
            <ArrowLeft size={25} color={props.color ? props.color : theme.colors.primary} />
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        alignSelf: "flex-start",
        marginBottom: 12,
    },
});