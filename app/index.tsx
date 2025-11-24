import RootLayout from "@/app/RootLayout";
import { ThemeProvider } from '@/src/theme/ThemeContext';
import React from 'react';
import { SafeAreaProvider } from "react-native-safe-area-context";
/**
 * Entry point of the app.
 * Loads the main AppNavigator which handles all navigation and screens.
 */
export default function Index() {
    return (
        <SafeAreaProvider>
            <ThemeProvider>
                <RootLayout />
            </ThemeProvider>
        </SafeAreaProvider>
    );
}