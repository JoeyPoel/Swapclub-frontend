import RootLayout from "@/app/RootLayout";
import { ThemeProvider, useTheme } from '@/src/theme/ThemeContext';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { SafeAreaProvider } from "react-native-safe-area-context";
/**
 * Entry point of the app.
 * Loads the main AppNavigator which handles all navigation and screens.
 */
export default function Index() {
    const { theme } = useTheme();   
    return (
        <>
            <StatusBar style="light" />
            <SafeAreaProvider style={{ flex: 1 , backgroundColor: theme.colors.background }}>
                <ThemeProvider>
                    <RootLayout />
                </ThemeProvider>
            </SafeAreaProvider>
        </>
    );
}