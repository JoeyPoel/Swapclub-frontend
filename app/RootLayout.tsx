import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "@/src/components/Header";
import AppNavigator from "@/src/navigation/AppNavigator";
import {StatusBar} from "expo-status-bar";
import {JSX} from "react/jsx-runtime";
import {useTheme} from "@/src/theme/ThemeContext";
import {lightTheme} from "@/src/theme/theme";

/**
 * Global app layout.
 * Automatically adds a shared header component at the top of the screen.
 * Everything inside here stays persistent across screen changes.
 */
export default function RootLayout(): JSX.Element {
    const { theme } = useTheme();

    return (
        <>
            <StatusBar style={theme === lightTheme ? "dark" : "light"}/>
            <SafeAreaView style={{flex: 1, backgroundColor: theme.colors.background}} edges={['top']}>
                <Header/>
                <AppNavigator/>
            </SafeAreaView>
        </>
    );
}