import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "@/src/components/Header";
import AppNavigator from "@/src/navigation/AppNavigator";

export default function RootLayout() {
    return (
        <SafeAreaView style={{ flex: 1 }} edges={['top']}>
            <Header />
            <AppNavigator />
        </SafeAreaView>
    );
}