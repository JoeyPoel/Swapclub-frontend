import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import AppNavigator from "@/src/navigation/AppNavigator";
import { StatusBar } from "expo-status-bar";
import {StyleSheet } from 'react-native';


/**
 * Global app layout.
 * Automatically adds a shared header component at the top of the screen.
 * Everything inside here stays persistent across screen changes.
 */
export default function RootLayout() {
    return (
        <>
            <StatusBar style={"dark"} />
            <SafeAreaView edges={[]} style={styles.view}>
                <AppNavigator />
            </SafeAreaView>
        </>
    );
}

const styles = StyleSheet.create({
    view: {
        flex: 1,
    }
})