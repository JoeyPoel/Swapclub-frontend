import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Wallet from "@/src/components/Wallet";
import ActivityHistory from "@/src/components/activity/ActivityHistory";
import SettingsItem from '@/src/components/SettingsItem';
import { useTheme } from '@/src/theme/ThemeContext';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { JSX } from "react/jsx-runtime";

export default function ProfileScreen(): JSX.Element {
    const { theme } = useTheme();
    const styles = createStyles(theme);
    const navigation = useNavigation<any>();
    return (
        <ScrollView nestedScrollEnabled={true}>
        <View style={styles.container}>
            <Wallet />
            <Text style={styles.title}>Profile Screen</Text>
            <SettingsItem
                icon={<Ionicons name="settings" size={24} color={theme.colors.text} />}
                title="App Preferences"
                onPress={() => navigation.navigate('AppPreferences')}
            />
            <ActivityHistory />
        </View>
        </ScrollView>
    );
}

const createStyles = (theme: any) => StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: theme.colors.background
    },
    title: {
        color: theme.colors.text,
        marginBottom: 10
    }
});