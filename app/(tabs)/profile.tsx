import React, {useEffect, useState} from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import Wallet from "@/src/components/Wallet";
import ActivityHistory from "@/src/components/activity/ActivityHistory";
import { useTheme } from '@/src/theme/ThemeContext';
import SettingsItem from '@/src/components/SettingsItem';
import { Ionicons } from '@expo/vector-icons';

import { JSX } from "react/jsx-runtime";
import {router} from "expo-router";
import {Routes} from "@/src/routes/routes";
import Login from "@/src/components/LoginCard";
import { useAuthForProvider } from "@/src/hooks/useAuthForProvider";

export default function ProfileScreen(): JSX.Element {
    const { theme } = useTheme();
    const styles = createStyles(theme);
    const { isLoggedIn } = useAuthForProvider();

    return (
        <View style={styles.container}>
            <ScrollView nestedScrollEnabled={true}>
            <View style={styles.content}>
                {isLoggedIn ? <Wallet /> : <Login />}
                <SettingsItem
                    icon={<Ionicons name="settings" size={24} color={theme.colors.text} />}
                    title="App Preferences"
                    onPress={() => router.push(Routes.APP_PREFERENCES)}
                />
                <ActivityHistory />
            </View>
            </ScrollView>
        </View>
    );
}

const createStyles = (theme: any) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background
    },
    content: {
        flex: 1,
        padding: 16,
        backgroundColor: theme.colors.background
    },
    title: {
        color: theme.colors.text,
        marginBottom: 10
    }
});