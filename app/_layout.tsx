import {ThemeProvider, useTheme} from '@/src/theme/ThemeContext';
import { Slot } from 'expo-router';
import React, {useEffect} from 'react';
import {Platform, StatusBar} from "react-native";
import * as NavigationBar from 'expo-navigation-bar';
import {SafeAreaView} from "react-native-safe-area-context";
import Header from "@/src/components/Header";
import Toast from "react-native-toast-message";
import {AuthProvider} from "@/src/components/AuthProvider";
// import {initDevToken} from "@/src/services/api";

export default function RootLayout() {
    return (
        <AuthProvider>
            <ThemeProvider>
                <RootLayoutInner />
            </ThemeProvider>
        </AuthProvider>
    );
}

function RootLayoutInner() {
    const { theme, mode } = useTheme();


    useEffect(() => {
        // Android nav bar button color
        if (Platform.OS === 'android') {
            (async () => {
                await NavigationBar.setButtonStyleAsync(mode === 'light' ? 'dark' : 'light');
            })();
        }
    }, [mode]);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }} edges={['top']}>
            <StatusBar barStyle={mode === 'light' ? 'dark-content' : 'light-content'} />
            <Header />
            <Slot />
            <Toast topOffset={50} />
        </SafeAreaView>
    );
}