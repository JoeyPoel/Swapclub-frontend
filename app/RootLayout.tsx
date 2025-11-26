import React from "react";
import AppNavigator from "@/src/navigation/AppNavigator";
import { StatusBar } from "expo-status-bar";
import {Platform, StyleSheet} from 'react-native';
import {JSX} from "react/jsx-runtime";
import {SafeAreaView} from "react-native-safe-area-context";
import {useTheme} from "@/src/theme/ThemeContext";

/**
 * Global app layout.
 * Automatically adds a shared header component at the top of the screen.
 * Everything inside here stays persistent across screen changes.
 */
export default function RootLayout(): JSX.Element {
    const { theme, mode } = useTheme();

    return (
        <>
            <StatusBar style={mode === "light" ? "dark" : "light"} />
            <SafeAreaView
                edges={ Platform.OS === "android" ? ["top"] : []}
                style={{flex: 1, backgroundColor: theme.colors.background}}
            >
                <AppNavigator />
            </SafeAreaView>
        </>
    );
}

const styles = StyleSheet.create({

})