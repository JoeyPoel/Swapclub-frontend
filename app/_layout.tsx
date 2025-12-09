import {ThemeProvider, useTheme} from '@/src/theme/ThemeContext';
import {Stack} from 'expo-router';
import React, {StrictMode, useEffect} from 'react';
import {Platform, StatusBar} from "react-native";
import * as NavigationBar from 'expo-navigation-bar';
import {SafeAreaView} from "react-native-safe-area-context";
import Header from "@/src/components/Header";
import Toast from "react-native-toast-message";
import {AuthProvider} from "@/src/components/AuthProvider";

export default function RootLayout() {
    return (
        <StrictMode>
            <AuthProvider>
                <ThemeProvider>
                    <RootLayoutInner />
                </ThemeProvider>
            </AuthProvider>
        </StrictMode>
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
            <Stack screenOptions={{ headerShown: false }}>
                <Stack.Screen name="(tabs)" />
                <Stack.Screen name="wallet-pass/index" />
                <Stack.Screen name="app-preferences/index" />
            </Stack>
            <Toast topOffset={50} />
        </SafeAreaView>
    );
}