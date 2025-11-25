import React from "react";
import AppNavigator from "@/src/navigation/AppNavigator";
import { StatusBar } from "expo-status-bar";
import {StyleSheet } from 'react-native';
import {JSX} from "react/jsx-runtime";

/**
 * Global app layout.
 * Automatically adds a shared header component at the top of the screen.
 * Everything inside here stays persistent across screen changes.
 */
export default function RootLayout(): JSX.Element {
    return (
        <>
            <StatusBar style={"dark"} />
                <AppNavigator />
        </>
    );
}

const styles = StyleSheet.create({
    view: {
        flex: 1,
    }
})