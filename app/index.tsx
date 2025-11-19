import React from 'react';
import AppNavigator from '../src/navigation/AppNavigator';
import {SafeAreaProvider} from "react-native-safe-area-context";
import RootLayout from "@/app/RootLayout";

/**
 * Entry point of the app.
 * Loads the main AppNavigator which handles all navigation and screens.
 */
export default function Index() {
    return(
        <SafeAreaProvider>
            <RootLayout />
        </SafeAreaProvider>
    );
}