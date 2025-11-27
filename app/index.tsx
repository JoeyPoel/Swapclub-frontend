import React, {useEffect} from "react";
import AppNavigator from '../src/navigation/AppNavigator';
import { SafeAreaView } from "react-native-safe-area-context";
import {useTheme} from "@/src/theme/ThemeContext";
import Header from "@/src/components/Header";
import {StatusBar, Platform} from 'react-native';
import * as NavigationBar from "expo-navigation-bar"
import Toast from 'react-native-toast-message';


export default function Index() {
    const { theme, mode } = useTheme();

    useEffect((): void => {
        if (Platform.OS === "android") {
            (async (): Promise<void> => {
                await NavigationBar.setButtonStyleAsync(mode === "light" ? "dark" : "light");
            })();
        }
    }, [mode]);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }} edges={["top"]}>
            <StatusBar
                barStyle={mode === "light" ? "dark-content" : "light-content"}
            />
            <Header />
            <AppNavigator />
            <Toast topOffset={50} />
        </SafeAreaView>
    );
}