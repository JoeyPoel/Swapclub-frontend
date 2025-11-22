import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "@/src/components/Header";
import AppNavigator from "@/src/navigation/AppNavigator";
import {StatusBar} from "expo-status-bar";

/**
 * Global app layout.
 * Automatically adds a shared header component at the top of the screen.
 * Everything inside here stays persistent across screen changes.
 */
export default function RootLayout() {
    return (
        <>
            <StatusBar style={"dark"}/>
            <SafeAreaView style={{flex: 1}} edges={['top']}>
                <Header/>
                <AppNavigator />
            </SafeAreaView>
        </>
    );
}