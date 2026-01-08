import { AuthProvider } from "@/src/components/AuthProvider";
import ChatAssistant from "@/src/components/ChatAssistant";
import Header from "@/src/components/Header";
import { ModalProvider } from "@/src/components/ModalProvider";
import { ThemeProvider, useTheme } from '@/src/theme/ThemeContext';
import * as NavigationBar from 'expo-navigation-bar';
import { Stack } from 'expo-router';
import React, { useEffect } from 'react';
import { Platform, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";

export default function RootLayout() {
    return (
        <AuthProvider>
            <ThemeProvider>
                <ModalProvider>
                    <RootLayoutInner />
                </ModalProvider>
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
            <Stack screenOptions={{ headerShown: false }}>
                <Stack.Screen name="(tabs)" />
                <Stack.Screen name="detail/[id]" />
                <Stack.Screen name="wallet-pass/index" />
                <Stack.Screen name="app-preferences/index" />
                <Stack.Screen name="login/index" />
                <Stack.Screen name="sign-up/index" />
            </Stack>
            <Toast topOffset={50} />
            <ChatAssistant />
        </SafeAreaView>
    );
}