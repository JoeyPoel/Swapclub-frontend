import React, {useEffect} from "react";
import * as NavigationBar from "expo-navigation-bar"
import AppNavigator from "@/src/navigation/AppNavigator";
import {Platform, StyleSheet, StatusBar} from 'react-native';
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

    useEffect((): void => {
        (async (): Promise<void> => {
            await NavigationBar.setButtonStyleAsync(mode === "light" ? "dark" : "light");
        })();
    }, [mode, theme]);


    return (
        <SafeAreaView
            edges={ Platform.OS === "android" ? ["top"] : []}
            style={{ flex: 1, backgroundColor: theme.colors.background }}
        >
            <StatusBar
                barStyle={mode === "light" ? "dark-content" : "light-content"}
            />
            <AppNavigator />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({

})