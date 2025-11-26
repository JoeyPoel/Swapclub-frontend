import React from "react";
import AppNavigator from "@/src/navigation/AppNavigator";
import { StatusBar } from "expo-status-bar";
import {Platform, StyleSheet} from 'react-native';
import {JSX} from "react/jsx-runtime";
import {SafeAreaView} from "react-native-safe-area-context";

/**
 * Global app layout.
 * Automatically adds a shared header component at the top of the screen.
 * Everything inside here stays persistent across screen changes.
 */
export default function RootLayout(): JSX.Element {
    return (
        <>
            <StatusBar style={"dark"} />
            <SafeAreaView edges={ Platform.OS === "android" ? ["top"] : []} style={styles.view}>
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